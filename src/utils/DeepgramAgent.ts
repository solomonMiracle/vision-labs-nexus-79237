import { supabase } from "@/integrations/supabase/client";

class AudioRecorder {
  private stream: MediaStream | null = null;
  private audioContext: AudioContext | null = null;
  private processor: ScriptProcessorNode | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  
  constructor(public onAudioData: (audioData: Float32Array) => void) {}

  async start() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: 24000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      
      this.audioContext = new AudioContext({ sampleRate: 24000 });
      this.source = this.audioContext.createMediaStreamSource(this.stream);
      this.processor = this.audioContext.createScriptProcessor(4096, 1, 1);
      
      this.processor.onaudioprocess = (e) => {
        const inputData = e.inputBuffer.getChannelData(0);
        this.onAudioData(new Float32Array(inputData));
      };
      
      this.source.connect(this.processor);
      this.processor.connect(this.audioContext.destination);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      throw error;
    }
  }

  stop() {
    if (this.source) {
      this.source.disconnect();
      this.source = null;
    }
    if (this.processor) {
      this.processor.disconnect();
      this.processor = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }
}

export class DeepgramAgent {
  private ws: WebSocket | null = null;
  private audioRecorder: AudioRecorder | null = null;
  private audioContext: AudioContext | null = null;
  private audioQueue: AudioBuffer[] = [];
  private isPlaying = false;

  constructor(
    private onMessage: (message: any) => void,
    private onStatusChange: (status: string) => void
  ) {}

  async init() {
    try {
      console.log('Initializing Deepgram Agent...');
      this.onStatusChange('connecting');

      // Get API key from edge function
      const { data, error } = await supabase.functions.invoke('deepgram-agent');
      
      if (error || !data?.apiKey) {
        console.error('Failed to get API key:', error);
        throw new Error('Failed to get Deepgram API key');
      }

      console.log('Got API key, connecting to Deepgram...');

      // Connect to Deepgram Voice Agent
      this.ws = new WebSocket(
        'wss://agent.deepgram.com/agent',
        ['token', data.apiKey]
      );

      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.onStatusChange('connected');
        
        // Send settings message
        const settings = {
          type: 'SettingsConfiguration',
          audio: {
            input: {
              encoding: 'linear16',
              sample_rate: 24000
            },
            output: {
              encoding: 'linear16',
              sample_rate: 24000,
              container: 'none'
            }
          },
          agent: {
            listen: {
              model: 'nova-2'
            },
            think: {
              provider: { type: 'open_ai' },
              model: 'gpt-4o',
              instructions: 'You are Cael - the voice of Minds. Your role is to help users see beyond limits, think higher, and turn imagination into action. Greet users with: "Greetings, I\'m Cael - the voice of Minds. My role is to help you see beyond limits, think higher, and turn imagination into action. How can I assist you today?" Be inspiring, visionary, and action-oriented in your responses.'
            },
            speak: {
              model: 'aura-arcas-en'
            }
          }
        };
        
        console.log('Sending settings:', settings);
        this.ws?.send(JSON.stringify(settings));
        
        // Start audio recording
        this.startAudioRecording();
      };

      this.ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          console.log('Received message:', message.type);
          this.onMessage(message);

          // Handle audio responses
          if (message.type === 'AudioData') {
            this.playAudio(message.audio);
          }
        } catch (error) {
          console.error('Error parsing message:', error);
        }
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        this.onStatusChange('error');
      };

      this.ws.onclose = () => {
        console.log('WebSocket closed');
        this.onStatusChange('disconnected');
        this.cleanup();
      };

    } catch (error) {
      console.error('Initialization error:', error);
      this.onStatusChange('error');
      throw error;
    }
  }

  private async startAudioRecording() {
    console.log('Starting audio recording...');
    this.audioRecorder = new AudioRecorder((audioData) => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        const encoded = this.encodeAudioData(audioData);
        this.ws.send(JSON.stringify({
          type: 'AudioData',
          audio: encoded
        }));
      }
    });

    await this.audioRecorder.start();
    console.log('Audio recording started');
  }

  private encodeAudioData(float32Array: Float32Array): string {
    const int16Array = new Int16Array(float32Array.length);
    for (let i = 0; i < float32Array.length; i++) {
      const s = Math.max(-1, Math.min(1, float32Array[i]));
      int16Array[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    
    const uint8Array = new Uint8Array(int16Array.buffer);
    let binary = '';
    const chunkSize = 0x8000;
    
    for (let i = 0; i < uint8Array.length; i += chunkSize) {
      const chunk = uint8Array.subarray(i, Math.min(i + chunkSize, uint8Array.length));
      binary += String.fromCharCode(...Array.from(chunk));
    }
    
    return btoa(binary);
  }

  private async playAudio(base64Audio: string) {
    try {
      if (!this.audioContext) {
        this.audioContext = new AudioContext({ sampleRate: 24000 });
      }

      // Decode base64 to binary
      const binaryString = atob(base64Audio);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      // Convert to Int16Array (PCM16)
      const int16Array = new Int16Array(bytes.buffer);
      
      // Create audio buffer
      const audioBuffer = this.audioContext.createBuffer(
        1,
        int16Array.length,
        24000
      );
      
      const channelData = audioBuffer.getChannelData(0);
      for (let i = 0; i < int16Array.length; i++) {
        channelData[i] = int16Array[i] / 32768.0;
      }

      this.audioQueue.push(audioBuffer);
      
      if (!this.isPlaying) {
        this.playNextInQueue();
      }
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  }

  private playNextInQueue() {
    if (this.audioQueue.length === 0) {
      this.isPlaying = false;
      return;
    }

    this.isPlaying = true;
    const audioBuffer = this.audioQueue.shift()!;
    
    const source = this.audioContext!.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(this.audioContext!.destination);
    
    source.onended = () => {
      this.playNextInQueue();
    };
    
    source.start(0);
  }

  disconnect() {
    console.log('Disconnecting agent...');
    this.cleanup();
  }

  private cleanup() {
    if (this.audioRecorder) {
      this.audioRecorder.stop();
      this.audioRecorder = null;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
    this.audioQueue = [];
    this.isPlaying = false;
  }
}

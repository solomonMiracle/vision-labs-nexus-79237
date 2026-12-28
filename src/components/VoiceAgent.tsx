import { useState } from "react";
import { readVoicePreference, saveVoicePreference } from "@/lib/cookie-consent";
import { Button } from "@/components/ui/button";
import { Mic, Settings } from "lucide-react";
import { toast } from "sonner";
import type { DeepgramAgent } from "@/utils/DeepgramAgent";
import type { OpenAIRealtimeAgent } from "@/utils/OpenAIRealtimeAgent";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { AIVoiceInput } from "@/components/ui/ai-voice-input";
import { AILoader } from "@/components/ui/ai-loader";

type Provider = "deepgram" | "openai";

const VoiceAssistantUI = ({ 
  status, 
  onDisconnect,
  transcript
}: { 
  status: string;
  onDisconnect: () => void;
  transcript: string[];
}) => {
  const isSpeaking = status === "speaking";
  const isListening = status === "listening";
  
  return (
    <div className="flex flex-col items-center gap-8 p-3 sm:p-8 w-full max-w-4xl mx-auto">

      <AIVoiceInput 
        isActive={isSpeaking || isListening}
        visualizerBars={48}
      />

      {/* AI Transcription Display */}
      <div className="w-full max-w-2xl">
        <div className="rounded-xl bg-background/50 border border-primary/20 backdrop-blur-sm overflow-hidden">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2 border-b border-primary/20">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-2">
                system/voice-transcription
              </span>
            </div>
          </div>
          <div className="p-4 font-mono text-sm h-64 overflow-y-auto bg-background/80">
            {transcript.length === 0 ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="animate-pulse">▸</span>
                <span>Waiting for voice input...</span>
              </div>
            ) : (
              <div className="space-y-2">
                {transcript.map((line, index) => (
                  <div key={index} className="flex gap-2">
                    <span className="text-primary">▸</span>
                    <span className="text-foreground">{line}</span>
                  </div>
                ))}
                {(isSpeaking || isListening) && (
                  <div className="flex items-center gap-2 text-primary">
                    <span className="animate-pulse">▸</span>
                    <span className="animate-pulse">Processing...</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-full space-y-4">
        <div className="p-4 rounded-xl bg-muted/50 border border-border/30">
          <p className="text-xs text-muted-foreground mb-2">Cael Status</p>
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                isListening
                  ? "bg-green-500 animate-pulse"
                  : isSpeaking
                  ? "bg-blue-500 animate-pulse"
                  : "bg-muted-foreground"
              }`}
            />
            <span className="text-sm capitalize">{status}</span>
          </div>
        </div>

        <Button 
          variant="default" 
          className="w-full bg-primary hover:bg-primary/90"
          onClick={onDisconnect}
        >
          End Conversation with Cael
        </Button>
      </div>
    </div>
  );
};

export const VoiceAgent = ({ onSpeakingChange }: { onSpeakingChange?: (speaking: boolean) => void }) => {
  const [provider, setProvider] = useState<Provider>(() => {
    return readVoicePreference();
  });
  const [agent, setAgent] = useState<DeepgramAgent | OpenAIRealtimeAgent | null>(null);
  const [status, setStatus] = useState<string>("disconnected");
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);

  const connectToAgent = async () => {
    setIsConnecting(true);
    try {
      const handleMessage = (message: any) => {
        console.log("Received message:", message);
        
        if (provider === "deepgram") {
          if (message.type === "UserStartedSpeaking") {
            setStatus("listening");
            setTranscript(prev => [...prev, "[User speaking...]"]);
          } else if (message.type === "AgentStartedSpeaking") {
            setStatus("speaking");
            onSpeakingChange?.(true);
          } else if (message.type === "AgentStoppedSpeaking") {
            setStatus("connected");
            onSpeakingChange?.(false);
          } else if (message.type === "UserTranscript" && message.transcript) {
            setTranscript(prev => {
              const newTranscript = [...prev];
              newTranscript[newTranscript.length - 1] = `User: ${message.transcript}`;
              return newTranscript;
            });
          } else if (message.type === "AgentTranscript" && message.transcript) {
            setTranscript(prev => [...prev, `Cael: ${message.transcript}`]);
          }
        } else {
          if (message.type === "input_audio_buffer.speech_started") {
            setStatus("listening");
            setTranscript(prev => [...prev, "[User speaking...]"]);
          } else if (message.type === "response.audio.delta") {
            setStatus("speaking");
            onSpeakingChange?.(true);
          } else if (message.type === "response.audio.done") {
            setStatus("connected");
            onSpeakingChange?.(false);
          } else if (message.type === "conversation.item.input_audio_transcription.completed" && message.transcript) {
            setTranscript(prev => {
              const newTranscript = [...prev];
              newTranscript[newTranscript.length - 1] = `User: ${message.transcript}`;
              return newTranscript;
            });
          } else if (message.type === "response.audio_transcript.delta" && message.delta) {
            setTranscript(prev => {
              const lastIndex = prev.length - 1;
              if (lastIndex >= 0 && prev[lastIndex].startsWith("Cael:")) {
                const newTranscript = [...prev];
                newTranscript[lastIndex] += message.delta;
                return newTranscript;
              } else {
                return [...prev, `Cael: ${message.delta}`];
              }
            });
          }
        }
      };

      const handleStatusChange = (newStatus: string) => {
        setStatus(newStatus);
      };

      let newAgent: DeepgramAgent | OpenAIRealtimeAgent;
      
      if (provider === "deepgram") {
        const { DeepgramAgent } = await import("@/utils/DeepgramAgent");
        newAgent = new DeepgramAgent(handleMessage, handleStatusChange);
      } else {
        const { OpenAIRealtimeAgent } = await import("@/utils/OpenAIRealtimeAgent");
        newAgent = new OpenAIRealtimeAgent(handleMessage, handleStatusChange);
      }

      await newAgent.init();
      setAgent(newAgent);
      setIsConnecting(false);
      toast.success(`Connected to ${provider === "deepgram" ? "Deepgram" : "OpenAI"}`);
    } catch (error) {
      console.error("Error connecting to agent:", error);
      toast.error(`Failed to connect to ${provider} agent. Please try again.`);
      setIsConnecting(false);
      setStatus("disconnected");
    }
  };

  const disconnectAgent = () => {
    agent?.disconnect();
    setAgent(null);
    setStatus("disconnected");
    setTranscript([]);
    onSpeakingChange?.(false);
  };

  const handleProviderChange = (newProvider: Provider) => {
    setProvider(newProvider);
    saveVoicePreference(newProvider);
    if (agent) {
      disconnectAgent();
    }
  };

  if (isConnecting) {
    return <AILoader />;
  }

  if (status === "disconnected") {
    return (
      <div className="flex flex-col items-center justify-center gap-8 p-3 sm:p-8 w-full">
        <div className="text-center space-y-3">
          <p className="text-lg text-muted-foreground max-w-2xl">
            An AI-powered space by Vision Minds to help you think beyond limits
          </p>
        </div>

        <Card className="w-full max-w-md p-4 sm:p-6 space-y-4 bg-transparent backdrop-blur-md border-white/10">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-white/70" />
            <label className="text-sm font-medium text-white">Select Thoughts</label>
          </div>
          <Select value={provider} onValueChange={handleProviderChange}>
            <SelectTrigger className="bg-white/5 border-white/20 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-background/95 backdrop-blur-md border-white/10">
              <SelectItem value="deepgram">Cael</SelectItem>
              <SelectItem value="openai">Rachael</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-white/60">
            {provider === "deepgram" 
              ? "Connect with Cael - your voice guide to visionary thinking"
              : "Advanced voice AI with GPT-4o reasoning"
            }
          </p>
        </Card>

        <Button
          onClick={connectToAgent}
          disabled={isConnecting}
          size="lg"
          className="bg-gradient-to-r from-blue-500 to-white hover:from-blue-600 hover:to-blue-50 text-gray-900 font-semibold shadow-lg hover:shadow-xl transition-all"
        >
          <Mic className="w-4 h-4 mr-2" />
          Speak
        </Button>
      </div>
    );
  }

  return <VoiceAssistantUI status={status} onDisconnect={disconnectAgent} transcript={transcript} />;
};

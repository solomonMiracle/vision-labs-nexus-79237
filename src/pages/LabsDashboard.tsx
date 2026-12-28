import { Helmet } from "react-helmet-async";
import { Navigation } from "@/components/Navigation";
import { StickyFooter } from "@/components/ui/sticky-footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Brain, MessageSquare, Mic, Send, Sparkles, Volume2, Square, Play } from "lucide-react";
import { useState } from "react";

const LabsDashboard = () => {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I'm your AI learning assistant. How can I help you today?" }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    setMessages([...messages, { role: "user", content: inputMessage }]);
    setInputMessage("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "I'm here to help you learn! This is a demo response. In the full version, I'll use advanced AI to provide personalized educational support." 
      }]);
    }, 1000);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // LiveKit integration will be implemented here
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
    // LiveKit voice playback will be implemented here
  };

  return (
    <>
      <Helmet>
        <title>My Labs | VizionMinds</title>
        <meta name="description" content="Your AI-powered learning companion. Access tutoring, voice learning, and smart analytics in one dashboard." />
        <link rel="canonical" href="https://www.viziontechnology.com/labs/dashboard" />
        <meta property="og:title" content="My Labs | VizionMinds" />
        <meta property="og:description" content="Your AI-powered learning companion. Access tutoring, voice learning, and smart analytics in one dashboard." />
        <meta property="og:url" content="https://www.viziontechnology.com/labs/dashboard" />
              <meta property="og:type" content="website" />
        <meta property="og:site_name" content="VizionMinds Technology Group" />
        <meta property="og:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
        <meta property="og:image:width" content="1536" />
        <meta property="og:image:height" content="1024" />
        <meta property="og:image:alt" content="VizionMinds Technology Group" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="My Labs | VizionMinds" />
        <meta name="twitter:description" content="Your AI-powered learning companion. Access tutoring, voice learning, and smart analytics in one dashboard." />
        <meta name="twitter:image" content="https://www.viziontechnology.com/__l5e/assets-v1/4ca7ce82-51c7-4502-b54f-56967c4a82d8/og-card.jpg" />
      </Helmet>
    <div className="min-h-screen bg-background relative">
      {/* Video Background */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-10"
        >
          <source src="/dashboard-video.mp4" type="video/mp4" />
        </video>
      </div>
      
      <Navigation />
      
      {/* Header */}
      <section className="pt-24 pb-8 px-4 border-b border-border/50 relative z-10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
                Welcome to{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-tertiary bg-clip-text text-transparent">
                  My Labs
                </span>
              </h1>
              <p className="text-muted-foreground font-light">Your AI-powered learning companion</p>
            </div>
            <Badge variant="secondary" className="px-4 py-2 font-display">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              Beta Access
            </Badge>
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="py-8 px-4 relative z-10">
        <div className="container mx-auto">
          <h2 className="sr-only">Labs Dashboard</h2>
          <div className="grid lg:grid-cols-3 gap-6">
            
            {/* AI Chat Interface */}
            <Card className="lg:col-span-2 glass-card border-border/50 flex flex-col h-[600px]">
              <div className="p-4 border-b border-border/50 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-semibold">AI Learning Assistant</h3>
                  <p className="text-xs text-muted-foreground font-light">Powered by Advanced AI</p>
                </div>
              </div>

              {/* Chat Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] p-4 rounded-2xl ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Input Area */}
              <div className="p-4 border-t border-border/50">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask me anything about your studies..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} size="icon" className="bg-primary hover:bg-primary/90" aria-label="Send message">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Voice Interface */}
            <div className="space-y-6">
              <Card className="glass-card border-border/50 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-tertiary flex items-center justify-center">
                    <Mic className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold">Voice Learning</h3>
                    <p className="text-xs text-muted-foreground font-light">Speak with AI</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-border/50">
                      {isRecording ? (
                        <div className="relative">
                          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary animate-pulse" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Volume2 className="w-12 h-12 text-white animate-pulse" />
                          </div>
                        </div>
                      ) : (
                        <Mic className="w-16 h-16 text-muted-foreground" />
                      )}
                    </div>
                  </div>

                  <Button 
                    onClick={toggleRecording}
                    className={`w-full ${isRecording ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-primary/90'}`}
                    size="lg"
                  >
                    {isRecording ? (
                      <>
                        <Square className="w-4 h-4 mr-2" />
                        Stop Recording
                      </>
                    ) : (
                      <>
                        <Mic className="w-4 h-4 mr-2" />
                        Start Voice Chat
                      </>
                    )}
                  </Button>

                  <div className="p-4 rounded-xl bg-muted/50 border border-border/30">
                    <p className="text-xs text-muted-foreground mb-2">Voice Status</p>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-muted-foreground'}`} />
                      <span className="text-sm">{isRecording ? 'Recording...' : 'Ready to speak'}</span>
                    </div>
                  </div>

                  <div className="text-center pt-2">
                    <p className="text-xs text-muted-foreground">
                      Powered by LiveKit • Real-time AI voice interaction
                    </p>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="glass-card border-border/50 p-6">
                <h3 className="font-display font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  {[
                    { label: "Practice Quiz", icon: Brain },
                    { label: "Study Session", icon: MessageSquare },
                    { label: "Voice Lesson", icon: Mic },
                  ].map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full justify-start"
                    >
                      <action.icon className="w-4 h-4 mr-2" />
                      {action.label}
                    </Button>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              {
                title: "AI Tutoring",
                description: "Get personalized help with any subject",
                icon: Brain,
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                title: "Voice Learning",
                description: "Learn through natural conversation",
                icon: Mic,
                gradient: "from-purple-500 to-pink-500"
              },
              {
                title: "Smart Analytics",
                description: "Track your learning progress",
                icon: Sparkles,
                gradient: "from-green-500 to-emerald-500"
              }
            ].map((feature, index) => (
              <Card key={index} className="glass-card border-border/50 p-6 hover:shadow-lg transition-all">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <StickyFooter />
    </div>
  </>
  );
};

export default LabsDashboard;

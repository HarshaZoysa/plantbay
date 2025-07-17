import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Upload, ImageIcon, SendIcon, InfoIcon, Volume2, VolumeX } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { sendMessageToOpenAI, extractPlantInfo } from "@/utils/api";
import ReactMarkdown from 'react-markdown';

// ChatMessage interface with optional image property
interface ChatMessage {
  id: number;
  role: string;
  content: string;
  image?: string;
  isProcessing?: boolean;
}

// Plant context tracking for follow-up questions
interface PlantContext {
  plantIdentified?: string;
  issuesFound?: string;
}

const ChatPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hello! I'm your plant care assistant. I can help with plant identification, care advice, troubleshooting plant problems, and gardening tips. Feel free to ask anything about your plants or upload a photo for analysis!",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [plantContext, setPlantContext] = useState<PlantContext>({});
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const lastSpokenMessageId = useRef<number | null>(null);

  function speak(text: string) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop any current speech
      const utterance = new window.SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  }

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      toast({
        title: "Authentication required",
        description: "Please login to use the chat feature",
        variant: "destructive",
      });
      navigate("/login");
    }
  }, [isAuthenticated, navigate, toast]);

  useEffect(() => {
    // Scroll to bottom of messages
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!speechEnabled) return;
    // Find the last assistant message
    const lastAssistantMsg = [...messages].reverse().find(m => m.role === 'assistant' && !m.isProcessing);
    if (lastAssistantMsg && lastSpokenMessageId.current !== lastAssistantMsg.id) {
      speak(lastAssistantMsg.content);
      lastSpokenMessageId.current = lastAssistantMsg.id;
    }
  }, [messages, speechEnabled]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim() && !selectedImage) return;
    
    // Add user message to chat
    const newUserMessage: ChatMessage = {
      id: messages.length + 1,
      role: "user",
      content: message,
    };
    
    if (selectedImage && previewUrl) {
      newUserMessage.image = previewUrl;
    }
    
    setMessages((prev) => [...prev, newUserMessage]);
    setMessage("");

    setIsLoading(true);
    
    try {
      // Add typing indicator message
      const typingIndicatorId = messages.length + 2;
      setMessages((prev) => [
        ...prev, 
        { 
          id: typingIndicatorId, 
          role: "assistant", 
          content: "", 
          isProcessing: true 
        }
      ]);

      // Send message to OpenAI with current plant context (for follow-up questions)
      const responseText = await sendMessageToOpenAI(
        message, 
        selectedImage || undefined,
        selectedImage ? undefined : plantContext // Only use context for text-only follow-ups
      );
      
      // If this was an image analysis, extract plant info for future context
      if (selectedImage) {
        const extractedInfo = extractPlantInfo(responseText);
        setPlantContext(extractedInfo);
        console.log("Updated plant context:", extractedInfo);
      }
      
      // Clean up after sending
      setSelectedImage(null);
      setPreviewUrl(null);
      
      // Remove typing indicator and add actual response
      setMessages((prev) => 
        prev.filter(msg => msg.id !== typingIndicatorId).concat({
          id: typingIndicatorId,
          role: "assistant",
          content: responseText,
        })
      );
    } catch (error) {
      console.error("Error processing message:", error);
      toast({
        title: "Error",
        description: "Failed to process your request. Please try again.",
        variant: "destructive",
      });
      
      // Remove typing indicator on error
      setMessages((prev) => prev.filter(msg => !msg.isProcessing));
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check if file is an image and not too large (10MB limit)
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid file",
          description: "Please upload an image file.",
          variant: "destructive",
        });
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Image must be less than 10MB.",
          variant: "destructive",
        });
        return;
      }
      
      setSelectedImage(file);
      const imageUrl = URL.createObjectURL(file);
      setPreviewUrl(imageUrl);
      
      // Reset plant context when new image is uploaded
      setPlantContext({});
      
      // Optional: Add a hint that image is ready to be sent
      if (!message) {
        setMessage("Please identify this plant and assess its health");
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Don't render chat UI if not authenticated
  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Authentication Required</h1>
          <p className="mb-6">Please login to use the chat feature.</p>
          <Button onClick={() => navigate("/login")}>Go to Login</Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2 text-center">Plant Care AI Assistant</h1>
        
        <div className="flex items-center justify-center mb-8 gap-2">
          <InfoIcon className="h-4 w-4 text-primary" />
          <p className="text-sm text-muted-foreground text-center">
            This assistant is specialized in plant care and gardening topics only
          </p>
        </div>
        <div className="flex justify-end mb-2">
          <Button
            type="button"
            variant={speechEnabled ? "default" : "outline"}
            size="icon"
            aria-label={speechEnabled ? "Disable speech" : "Enable speech"}
            onClick={() => {
              setSpeechEnabled((v) => {
                if (v) {
                  // If turning OFF, stop any ongoing speech
                  if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                  }
                }
                return !v;
              });
            }}
          >
            {speechEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </Button>
        </div>
        
        <Card className="max-w-3xl mx-auto">
          <CardContent className="p-0">
            <div className="h-[500px] overflow-y-auto p-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`mb-4 ${
                    msg.role === "user" 
                      ? "ml-auto max-w-[80%] text-right" 
                      : "mr-auto max-w-[80%]"
                  }`}
                >
                  <div 
                    className={`rounded-lg p-3 inline-block ${
                      msg.role === "user" 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-muted"
                    }`}
                  >
                    {msg.image && (
                      <div className="mb-2">
                        <img 
                          src={msg.image} 
                          alt="Uploaded plant" 
                          className="rounded max-w-full h-auto max-h-60" 
                        />
                      </div>
                    )}
                    {msg.isProcessing ? (
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 rounded-full bg-current animate-bounce" />
                        <div className="w-2 h-2 rounded-full bg-current animate-bounce delay-75" />
                        <div className="w-2 h-2 rounded-full bg-current animate-bounce delay-150" />
                      </div>
                    ) : (
                      msg.role === "assistant" ? (
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      ) : (
                        <p>{msg.content}</p>
                      )
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {msg.role === "user" ? "You" : "Plant AI"}
                  </p>
                </div>
              ))}
              
              <div ref={endOfMessagesRef} />
            </div>
            
            <div className="border-t p-4">
              <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                <Button 
                  type="button" 
                  size="icon" 
                  variant="ghost" 
                  onClick={triggerFileInput}
                  disabled={isLoading}
                >
                  <ImageIcon className="h-5 w-5" />
                  <span className="sr-only">Upload image</span>
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={isLoading}
                />
                
                {previewUrl && (
                  <div className="relative">
                    <img 
                      src={previewUrl} 
                      alt="Preview" 
                      className="h-10 w-10 rounded object-cover"
                    />
                    <button
                      type="button"
                      className="absolute -top-2 -right-2 h-4 w-4 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center"
                      onClick={() => {
                        setSelectedImage(null);
                        setPreviewUrl(null);
                        // Reset default message if it was our suggestion
                        if (message === "Please identify this plant and assess its health") {
                          setMessage("");
                        }
                      }}
                      disabled={isLoading}
                    >
                      ×
                    </button>
                  </div>
                )}
                
                <Input
                  placeholder={selectedImage ? "What would you like to know about this plant?" : "Ask about plant care..."}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button 
                  type="submit" 
                  size="icon"
                  disabled={isLoading || (!message.trim() && !selectedImage)}
                >
                  <SendIcon className="h-5 w-5" />
                  <span className="sr-only">Send message</span>
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
        
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Ask questions about plant care, upload photos for plant identification and health assessment,
            or get advice specific to your plants. <span className="font-medium">This assistant only answers plant-related questions.</span>
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default ChatPage;

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { analyzeWellbeing } from '@/app/actions';
import Header from '@/components/layout/header';
import LiveInput from '@/components/layout/live-input';
import ResultsPanel from '@/components/layout/results-panel';
import ControlPanel from '@/components/layout/control-panel';
import MissionReport from '@/components/layout/mission-report';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Bot, Mic, MicOff, User } from 'lucide-react';
import { textToSpeech } from '@/ai/flows/tts-flow';
import { speechToText } from '@/ai/flows/stt-flow';
import { runSupportDialog } from '@/ai/flows/support-dialog-flow';
import type { SupportDialogInput } from '@/ai/flows/types';
import { generateDialog } from '@/ai/flows/dialog-flow';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

type ConversationEntry = {
  speaker: 'user' | 'assistant';
  text: string;
};

export default function Home() {
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [isSessionStarted, setIsSessionStarted] = useState(false);
  const [isAutoAnalysis, setIsAutoAnalysis] = useState(false);
  const [isManualAnalysis, setIsManualAnalysis] = useState(false);
  const [emotion, setEmotion] = useState('');
  const [emotionReason, setEmotionReason] = useState('');
  const [posture, setPosture] = useState('');
  const [postureReason, setPostureReason] = useState('');
  const [report, setReport] = useState('No report generated yet.');
  const [isAssistantSpeaking, setIsAssistantSpeaking] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [conversation, setConversation] = useState<ConversationEntry[]>([]);
  const [isListening, setIsListening] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const analysisIntervalRef = useRef<NodeJS.Timeout>();
  const streamRef = useRef<MediaStream | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const conversationHistoryRef = useRef<string[]>([]);

  const stopListening = useCallback(() => {
    if (mediaRecorderRef.current && isListening) {
      mediaRecorderRef.current.stop();
      setIsListening(false);
    }
  }, [isListening]);

  const speak = useCallback(async (text: string) => {
    if (!text) return;
    setIsAssistantSpeaking(true);
    stopListening();
    try {
      const audioData = await textToSpeech(text);
      if (audioRef.current && audioData) {
        audioRef.current.src = audioData;
        await audioRef.current.play();
        return new Promise<void>((resolve) => {
          audioRef.current!.onended = () => {
            setIsAssistantSpeaking(false);
            resolve();
          };
        });
      } else {
        setIsAssistantSpeaking(false);
      }
    } catch (error) {
      console.error("TTS failed:", error);
      setIsAssistantSpeaking(false);
      toast({
        variant: 'destructive',
        title: 'Text-to-Speech Error',
        description: 'Could not play audio response.',
      });
    }
  }, [toast, stopListening]);

  const startListening = useCallback(() => {
    if (streamRef.current && !isListening && !isAssistantSpeaking) {
      mediaRecorderRef.current = new MediaRecorder(streamRef.current);
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        audioChunksRef.current = [];
        if (audioBlob.size === 0) return;
        
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          try {
            const { text } = await speechToText({ audioDataUri: base64Audio });
            if (text) {
              setConversation(prev => [...prev, { speaker: 'user', text }]);
              conversationHistoryRef.current.push(`User: ${text}`);

              const dialogInput: SupportDialogInput = {
                userInput: text,
                history: conversationHistoryRef.current.join('\n'),
              };
              const { response } = await runSupportDialog(dialogInput);
              setConversation(prev => [...prev, { speaker: 'assistant', text: response }]);
              conversationHistoryRef.current.push(`Assistant: ${response}`);
              await speak(response);
            }
          } catch (error) {
            console.error("STT or Dialog flow failed:", error);
            toast({
              variant: 'destructive',
              title: 'Could not process audio',
              description: 'The AI service may be temporarily unavailable.',
            });
          } finally {
             if (isDialogOpen) {
              startListening();
            }
          }
        };
      };
      audioChunksRef.current = [];
      mediaRecorderRef.current.start();
      setIsListening(true);
    }
  }, [isAssistantSpeaking, isListening, toast, speak, isDialogOpen]);

  const handleAnalysis = useCallback(async (isManual = false) => {
    if (isManual) {
      setIsManualAnalysis(true);
    }
  
    try {
      if (videoRef.current?.srcObject) {
        const dialogResult = await generateDialog({ context: 'Starting a routine wellbeing check.' });
        
        if (dialogResult && dialogResult.response) {
            await speak(dialogResult.response);
        } else {
             toast({
                variant: 'destructive',
                title: 'Analysis Warning',
                description: 'Could not get initial greeting from AI service, but proceeding with analysis.',
            });
        }
  
        const stream = videoRef.current.srcObject as MediaStream;
        const track = stream.getVideoTracks()[0];
        if (!track) {
            console.error("No video track found");
            setIsManualAnalysis(false);
            return;
        }
        const imageCapture = new ImageCapture(track);
        const imageBitmap = await imageCapture.grabFrame();
  
        const canvas = document.createElement('canvas');
        canvas.width = imageBitmap.width;
        canvas.height = imageBitmap.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(imageBitmap, 0, 0);
          const base64data = canvas.toDataURL('image/jpeg');
          const result = await analyzeWellbeing(base64data);
          if (result) {
            setEmotion(result.emotion);
            setEmotionReason(result.emotionReason);
            setPosture(result.posture);
            setPostureReason(result.postureReason);
            setReport(result.report);
          }
        }
      }
    } catch (error) {
      console.error('Analysis failed', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'Could not analyze the video frame. The AI service may be temporarily unavailable.',
      });
    } finally {
      if (isManual) {
        setIsManualAnalysis(false);
      }
    }
  }, [speak, toast]);

  const startAutoAnalysis = useCallback(() => {
    handleAnalysis(); // Run once immediately
    analysisIntervalRef.current = setInterval(() => {
      handleAnalysis();
    }, 5 * 60 * 1000); // Run every 5 minutes
  }, [handleAnalysis]);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setHasCameraPermission(true);
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this app.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);

  const handleStartSession = () => {
    if (!hasCameraPermission) {
      toast({
        variant: 'destructive',
        title: 'Camera Not Available',
        description: 'Please grant camera access to start the session.',
      });
      return;
    }
    setIsSessionStarted(true);
  };

  const toggleAutoAnalysis = () => {
    setIsAutoAnalysis((prev) => !prev);
  };

  useEffect(() => {
    if (isSessionStarted && isAutoAnalysis) {
      startAutoAnalysis();
    } else {
      if (analysisIntervalRef.current) {
        clearInterval(analysisIntervalRef.current);
      }
    }
    return () => {
      if (analysisIntervalRef.current) {
        clearInterval(analysisIntervalRef.current);
      }
    };
  }, [isSessionStarted, isAutoAnalysis, startAutoAnalysis]);


  const openSupportDialog = async () => {
    setIsDialogOpen(true);
    setConversation([]);
    conversationHistoryRef.current = [];
    const initialPrompt = "Hello, I'm Maitri. I'm here to listen. What's on your mind?";
    setConversation([{ speaker: 'assistant', text: initialPrompt }]);
    const speakPromise = speak(initialPrompt);
    speakPromise.then(() => {
        if (isDialogOpen) {
            startListening();
        }
    });
  };

  const closeSupportDialog = () => {
    setIsDialogOpen(false);
    stopListening();
    if(audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
    }
    setIsAssistantSpeaking(false);
  }

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleToggleListening = () => {
    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
  }

  return (
    <main className="min-h-screen bg-background font-body">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <LiveInput videoRef={videoRef} hasCameraPermission={hasCameraPermission} />
                </div>
                <div>
                    <ControlPanel
                    isAutoAnalysis={isAutoAnalysis}
                    isManualAnalysis={isManualAnalysis}
                    isSessionStarted={isSessionStarted}
                    isAssistantSpeaking={isAssistantSpeaking}
                    onToggleAutoAnalysis={toggleAutoAnalysis}
                    onManualAnalysis={() => handleAnalysis(true)}
                    onStartSession={handleStartSession}
                    onOpenDialog={openSupportDialog}
                    onToggleAssistantAudio={() => {}}
                    />
                </div>
            </div>
             <ResultsPanel
              emotion={emotion}
              emotionReason={emotionReason}
              posture={posture}
              postureReason={postureReason}
              isLoading={isManualAnalysis}
            />
          </div>
          <div className="space-y-8 lg:col-span-1">
            <MissionReport report={report} />
          </div>
        </div>
      </div>
      <Dialog open={isDialogOpen} onOpenChange={(open) => { if (!open) closeSupportDialog(); else setIsDialogOpen(open);}}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Support Dialog</DialogTitle>
            <DialogDescription>
              Speak with your AI companion, Maitri.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="h-64 p-4 border rounded-md">
            <div className="space-y-4">
              {conversation.map((entry, index) => (
                <div key={index} className={cn("flex items-end gap-2", entry.speaker === 'user' ? 'justify-end' : 'justify-start')}>
                    {entry.speaker === 'assistant' && <Bot className="h-6 w-6 shrink-0" />}
                    <div className={cn("max-w-[75%] rounded-lg p-3 text-sm", entry.speaker === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                        <p>{entry.text}</p>
                    </div>
                    {entry.speaker === 'user' && <User className="h-6 w-6 shrink-0" />}
                </div>
              ))}
               {isListening && <p className="text-sm text-center text-muted-foreground animate-pulse">Listening...</p>}
               {isAssistantSpeaking && <p className="text-sm text-center text-muted-foreground animate-pulse">Assistant is speaking...</p>}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button
                onClick={handleToggleListening}
                disabled={isAssistantSpeaking}
                size="lg"
                className={cn("w-full", isListening && "bg-destructive hover:bg-destructive/90")}
            >
                {isListening ? <MicOff className="mr-2" /> : <Mic className="mr-2" />}
                {isListening ? 'Stop Listening' : 'Press to Speak'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <audio ref={audioRef} className="hidden" />
    </main>
  );
}

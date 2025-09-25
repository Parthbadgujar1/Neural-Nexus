
// src/app/chatbot/page.tsx
'use client';

import { enhanceChatbotConversation } from '@/ai/flows/enhance-chatbot-conversations';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Bot, Send, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  useEffect(() => {
    // Scroll to the bottom every time messages or loading state changes
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if a modifier key is pressed or if the user is already in an input-like element
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement ||
        document.activeElement?.hasAttribute('contenteditable')
      ) {
        return;
      }

      // Check for valid typing characters and focus the input.
      // This is a simplified check for printable characters.
      if (e.key.length === 1) {
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const messageHistory = messages
        .map((msg) => `${msg.role}: ${msg.content}`)
        .join('\n');

      const response = await enhanceChatbotConversation({
        userId: 'local-user',
        sessionId: 'session-abc',
        latestUserMessage: input,
        messageHistory: messageHistory,
        consentForTranscript: true,
        userProfile: JSON.stringify({ name: 'User' }),
      });

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.enhancedResponse,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error('Error enhancing conversation:', error);
      let content = "I'm having trouble connecting right now. Please try again later.";
      if (error.message && (error.message.includes('429') || error.message.includes('Too Many Requests'))) {
        content = "It looks like we've hit the daily limit for requests. Please check your API key and plan, or try again tomorrow.";
      }
      const errorMessage: Message = {
        role: 'assistant',
        content,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };
  
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <Card className="flex flex-1 flex-col">
        <CardHeader>
          <CardTitle>AI Chatbot</CardTitle>
          <CardDescription>
            Your confidential space to talk. I'm here to listen.
          </CardDescription>
        </CardHeader>
        <CardContent ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto pr-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-3 animate-in fade-in-50 duration-500',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-9 w-9 border">
                  <AvatarFallback>
                    <Bot />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-md rounded-lg p-3',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                <p>{message.content}</p>
              </div>
              {message.role === 'user' && (
                <Avatar className="h-9 w-9 border">
                  {userAvatar && <AvatarImage src={userAvatar.imageUrl} />}
                  <AvatarFallback>
                    {getInitials('User')}
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
           {loading && (
            <div className="flex items-start gap-3 justify-start">
              <Avatar className="h-9 w-9 border">
                <AvatarFallback>
                  <Bot />
                </AvatarFallback>
              </Avatar>
              <div className="max-w-md rounded-lg p-3 bg-muted">
                <div className="h-4 w-24 animate-pulse rounded-md bg-background"></div>
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t pt-6">
          <form onSubmit={handleSendMessage} className="flex w-full gap-2">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={loading}
            />
            <Button type="submit" disabled={loading || !input.trim()}>
              <Send />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}

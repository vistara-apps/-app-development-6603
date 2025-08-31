import { useState, useCallback } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useVoiceAgent() {
  const [messages, setMessages] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const processVoiceInput = useCallback(async (audioBlob) => {
    setIsProcessing(true);
    
    try {
      // Convert audio to text (speech-to-text)
      const formData = new FormData();
      formData.append('file', audioBlob, 'audio.wav');
      formData.append('model', 'whisper-1');

      const transcription = await openai.audio.transcriptions.create({
        file: audioBlob,
        model: 'whisper-1',
      });

      const userMessage = {
        id: Date.now(),
        type: 'user',
        content: transcription.text,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, userMessage]);

      // Generate AI response
      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful voice assistant. Keep responses concise and conversational.'
          },
          {
            role: 'user',
            content: transcription.text
          }
        ],
      });

      const aiResponse = completion.choices[0].message.content;

      // Convert response to speech
      const speech = await openai.audio.speech.create({
        model: 'tts-1',
        voice: 'alloy',
        input: aiResponse,
      });

      const audioUrl = URL.createObjectURL(await speech.blob());
      
      const aiMessage = {
        id: Date.now() + 1,
        type: 'agent',
        content: aiResponse,
        audioUrl,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);

      // Play the audio
      const audio = new Audio(audioUrl);
      audio.play();

    } catch (error) {
      console.error('Error processing voice input:', error);
      const errorMessage = {
        id: Date.now(),
        type: 'agent',
        content: 'Sorry, I encountered an error processing your request.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  return {
    messages,
    isProcessing,
    processVoiceInput
  };
}
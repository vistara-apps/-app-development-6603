import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Play, Pause, Square } from 'lucide-react';
import WaveformVisualizer from './WaveformVisualizer';
import AgentChatBubble from './AgentChatBubble';
import PaymentModal from './PaymentModal';
import { useVoiceSession } from '../hooks/useVoiceSession';
import { usePaymentContext } from '../hooks/usePaymentContext';

const VoiceInterface = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [sessionCost, setSessionCost] = useState(0);
  
  const mediaRecorderRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const audioStreamRef = useRef(null);

  const { 
    messages, 
    isProcessing, 
    processVoiceInput, 
    sessionId 
  } = useVoiceSession();

  const { createSession } = usePaymentContext();

  useEffect(() => {
    // Initialize audio context for visualization
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          audioStreamRef.current = stream;
          audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
          analyserRef.current = audioContextRef.current.createAnalyser();
          const source = audioContextRef.current.createMediaStreamSource(stream);
          source.connect(analyserRef.current);
          analyserRef.current.fftSize = 256;
        })
        .catch(err => console.warn('Audio access denied:', err));
    }

    return () => {
      if (audioStreamRef.current) {
        audioStreamRef.current.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      if (!audioStreamRef.current) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioStreamRef.current = stream;
      }

      mediaRecorderRef.current = new MediaRecorder(audioStreamRef.current);
      const audioChunks = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        await processVoiceInput(audioBlob);
        
        // Simulate session cost calculation
        const cost = Math.random() * 0.005 + 0.001; // $0.001 - $0.006
        setSessionCost(cost);
        setShowPaymentModal(true);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);

      // Start audio level monitoring
      const updateAudioLevel = () => {
        if (analyserRef.current && isRecording) {
          const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
          analyserRef.current.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
          setAudioLevel(average / 255);
          requestAnimationFrame(updateAudioLevel);
        }
      };
      updateAudioLevel();

    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setAudioLevel(0);
    }
  };

  const handlePaymentComplete = async () => {
    try {
      await createSession();
      setShowPaymentModal(false);
      // Continue with the session
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
      {/* Main Voice Interface */}
      <div className="lg:col-span-2 space-y-lg">
        {/* Voice Control Panel */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-xl shadow-card">
          <div className="text-center space-y-lg">
            <h2 className="text-2xl font-bold text-text-primary">Voice Agent</h2>
            <p className="text-text-secondary">Speak naturally with your AI voice agent</p>
            
            {/* Large Microphone Button */}
            <div className="flex justify-center">
              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isProcessing}
                className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isRecording
                    ? 'bg-red-500 recording-pulse shadow-lg shadow-red-500/30'
                    : isProcessing
                    ? 'bg-surface cursor-not-allowed'
                    : 'bg-primary hover:bg-primary/80 shadow-lg shadow-primary/30'
                }`}
              >
                {isProcessing ? (
                  <div className="animate-spin w-8 h-8 border-2 border-white border-t-transparent rounded-full"></div>
                ) : isRecording ? (
                  <Square className="w-8 h-8 text-white" />
                ) : (
                  <Mic className="w-8 h-8 text-white" />
                )}
              </button>
            </div>

            {/* Status Text */}
            <div className="text-center">
              {isProcessing && (
                <p className="text-accent animate-pulse">Processing your voice...</p>
              )}
              {isRecording && (
                <p className="text-red-400">Recording... Click to stop</p>
              )}
              {!isRecording && !isProcessing && (
                <p className="text-text-secondary">Click to start recording</p>
              )}
            </div>
          </div>
        </div>

        {/* Waveform Visualizer */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <h3 className="text-lg font-semibold mb-md text-text-primary">Audio Visualization</h3>
          <WaveformVisualizer audioLevel={audioLevel} isRecording={isRecording} />
        </div>

        {/* Chat History */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <h3 className="text-lg font-semibold mb-md text-text-primary">Conversation</h3>
          <div className="space-y-md max-h-96 overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-text-secondary text-center py-lg">
                Start a conversation by recording your voice
              </p>
            ) : (
              messages.map((message, index) => (
                <AgentChatBubble
                  key={index}
                  variant={message.type}
                  message={message.content}
                  timestamp={message.timestamp}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-lg">
        {/* Session Info */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <h3 className="text-lg font-semibold mb-md text-text-primary">Session Info</h3>
          <div className="space-y-md text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Session ID:</span>
              <span className="text-text-primary font-mono">
                {sessionId ? `${sessionId.slice(0, 8)}...` : 'Not started'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Messages:</span>
              <span className="text-text-primary">{messages.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Status:</span>
              <span className={`${isRecording ? 'text-red-400' : isProcessing ? 'text-yellow-400' : 'text-accent'}`}>
                {isRecording ? 'Recording' : isProcessing ? 'Processing' : 'Ready'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Settings */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <h3 className="text-lg font-semibold mb-md text-text-primary">Settings</h3>
          <div className="space-y-md">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary text-sm">Auto-pay</span>
              <button className="w-10 h-6 bg-accent rounded-full relative transition-all duration-200">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-all duration-200"></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary text-sm">Voice feedback</span>
              <button className="w-10 h-6 bg-accent rounded-full relative transition-all duration-200">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 transition-all duration-200"></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary text-sm">Low latency</span>
              <button className="w-10 h-6 bg-surface rounded-full relative transition-all duration-200">
                <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 transition-all duration-200"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <h3 className="text-lg font-semibold mb-md text-text-primary">Payment</h3>
          <div className="space-y-md text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Rate:</span>
              <span className="text-text-primary">$0.001-$0.006/msg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Network:</span>
              <span className="text-accent">Base</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Currency:</span>
              <span className="text-text-primary">USDC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          onPayment={handlePaymentComplete}
          amount={sessionCost}
        />
      )}
    </div>
  );
};

export default VoiceInterface;
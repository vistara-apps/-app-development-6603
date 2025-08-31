import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { AudioInputButton } from './components/AudioInputButton';
import { AgentChatBubble } from './components/AgentChatBubble';
import { PaymentStatusIndicator } from './components/PaymentStatusIndicator';
import { Dashboard } from './components/Dashboard';
import { usePaymentContext } from './hooks/usePaymentContext';
import { useVoiceAgent } from './hooks/useVoiceAgent';
import { Bot, BarChart3, MessageCircle } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('chat');
  const [paid, setPaid] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  
  const { createSession } = usePaymentContext();
  const { messages, isProcessing, processVoiceInput } = useVoiceAgent();

  const handlePayment = async () => {
    try {
      setPaymentStatus('pending');
      await createSession();
      setPaymentStatus('success');
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      setPaymentStatus('failed');
    }
  };

  const handleAudioRecorded = async (audioBlob) => {
    if (!paid) {
      await handlePayment();
      return;
    }
    
    await processVoiceInput(audioBlob);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Voice Weaver</h1>
              <p className="text-white/70 text-sm">Craft expressive AI voice agents</p>
            </div>
          </div>
          
          <ConnectButton />
        </header>

        {!isConnected ? (
          // Onboarding Screen
          <div className="glass rounded-lg p-8 text-center max-w-md mx-auto">
            <Bot className="w-16 h-16 text-accent mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Welcome to Voice Weaver</h2>
            <p className="text-text-secondary mb-6">
              Connect your wallet to start creating expressive AI voice agents with realtime speech-to-speech capabilities.
            </p>
            <ConnectButton />
          </div>
        ) : (
          <>
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'chat' 
                    ? 'bg-accent text-white' 
                    : 'text-text-secondary hover:text-white hover:bg-surface'
                }`}
              >
                <MessageCircle className="w-4 h-4" />
                Voice Chat
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === 'dashboard' 
                    ? 'bg-accent text-white' 
                    : 'text-text-secondary hover:text-white hover:bg-surface'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                Dashboard
              </button>
            </div>

            {activeTab === 'chat' ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chat Interface */}
                <div className="lg:col-span-2 glass rounded-lg p-6">
                  <div className="h-96 overflow-y-auto mb-6 space-y-4">
                    {messages.length === 0 ? (
                      <div className="text-center text-text-secondary py-12">
                        <Bot className="w-12 h-12 text-accent mx-auto mb-4" />
                        <p>Start a conversation with your AI voice agent</p>
                        <p className="text-sm mt-2">Press the microphone to begin</p>
                      </div>
                    ) : (
                      messages.map((message) => (
                        <AgentChatBubble key={message.id} message={message} />
                      ))
                    )}
                    
                    {isProcessing && (
                      <div className="flex items-center justify-center py-4">
                        <div className="animate-spin w-6 h-6 border-2 border-accent border-t-transparent rounded-full" />
                        <span className="ml-2 text-text-secondary">Processing...</span>
                      </div>
                    )}
                  </div>

                  {/* Audio Input */}
                  <div className="flex justify-center">
                    <AudioInputButton 
                      onAudioRecorded={handleAudioRecorded}
                      disabled={isProcessing}
                    />
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Payment Status */}
                  <div className="glass rounded-lg p-4">
                    <h3 className="font-semibold mb-3">Session Status</h3>
                    <PaymentStatusIndicator 
                      status={paymentStatus} 
                      amount="0.001"
                    />
                    {!paid && (
                      <p className="text-text-secondary text-sm mt-2">
                        Each voice interaction costs 0.001 USDC
                      </p>
                    )}
                  </div>

                  {/* Session Info */}
                  <div className="glass rounded-lg p-4">
                    <h3 className="font-semibold mb-3">Current Session</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Messages:</span>
                        <span>{messages.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Model:</span>
                        <span>GPT-4 Turbo</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Voice:</span>
                        <span>Alloy</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="glass rounded-lg p-4">
                    <h3 className="font-semibold mb-3">Quick Actions</h3>
                    <div className="space-y-2">
                      <button 
                        onClick={() => {
                          setPaid(false);
                          setPaymentStatus(null);
                        }}
                        className="w-full text-left text-sm text-accent hover:underline"
                      >
                        Reset Payment Status
                      </button>
                      <button className="w-full text-left text-sm text-accent hover:underline">
                        Export Session
                      </button>
                      <button className="w-full text-left text-sm text-accent hover:underline">
                        Voice Settings
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Dashboard />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
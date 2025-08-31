import React, { useState } from 'react';
import Header from './components/Header';
import VoiceInterface from './components/VoiceInterface';
import Dashboard from './components/Dashboard';
import SessionHistory from './components/SessionHistory';

function App() {
  const [activeTab, setActiveTab] = useState('voice');

  return (
    <div className="min-h-screen gradient-bg">
      <Header />
      
      <main className="container mx-auto px-4 py-xl max-w-6xl">
        <div className="mb-lg">
          <div className="flex space-x-md bg-surface/50 p-sm rounded-lg backdrop-blur-sm">
            <button
              onClick={() => setActiveTab('voice')}
              className={`px-lg py-md rounded-md font-medium transition-all duration-200 ${
                activeTab === 'voice'
                  ? 'bg-primary text-white shadow-lg'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Voice Agent
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-lg py-md rounded-md font-medium transition-all duration-200 ${
                activeTab === 'dashboard'
                  ? 'bg-primary text-white shadow-lg'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-lg py-md rounded-md font-medium transition-all duration-200 ${
                activeTab === 'history'
                  ? 'bg-primary text-white shadow-lg'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              History
            </button>
          </div>
        </div>

        {activeTab === 'voice' && <VoiceInterface />}
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'history' && <SessionHistory />}
      </main>
    </div>
  );
}

export default App;
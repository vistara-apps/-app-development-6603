import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Mic, Waves } from 'lucide-react';

const Header = () => {
  return (
    <header className="border-b border-surface/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-lg max-w-6xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-md">
            <div className="flex items-center space-x-sm">
              <div className="bg-primary/20 p-sm rounded-lg">
                <Waves className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">Voice Weaver</h1>
                <p className="text-sm text-text-secondary">AI Voice Agent Platform</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-lg">
            <div className="hidden md:flex items-center space-x-md text-sm text-text-secondary">
              <span>Base Network</span>
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            </div>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
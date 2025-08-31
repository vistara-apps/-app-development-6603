import React from 'react';
import { Bot, User, Volume2 } from 'lucide-react';

export function AgentChatBubble({ message }) {
  const isUser = message.type === 'user';
  const isAgent = message.type === 'agent';

  const playAudio = () => {
    if (message.audioUrl) {
      const audio = new Audio(message.audioUrl);
      audio.play();
    }
  };

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} mb-4`}>
      {/* Avatar */}
      <div className={`
        w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
        ${isUser ? 'bg-primary' : 'bg-accent'}
      `}>
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Message bubble */}
      <div className={`
        max-w-xs lg:max-w-md px-4 py-2 rounded-lg
        ${isUser 
          ? 'bg-primary text-white' 
          : 'bg-surface border border-white/10'
        }
      `}>
        <p className="text-sm leading-relaxed">{message.content}</p>
        
        {/* Audio controls for agent messages */}
        {isAgent && message.audioUrl && (
          <button
            onClick={playAudio}
            className="mt-2 flex items-center gap-1 text-xs text-accent hover:text-accent/80"
          >
            <Volume2 className="w-3 h-3" />
            Play audio
          </button>
        )}
        
        <div className="text-xs opacity-50 mt-1">
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
}
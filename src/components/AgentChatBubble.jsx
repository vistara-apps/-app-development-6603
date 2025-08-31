import React from 'react';
import { User, Bot, Clock } from 'lucide-react';

const AgentChatBubble = ({ variant, message, timestamp }) => {
  const isUser = variant === 'user';
  const isAgent = variant === 'agent';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-md`}>
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-sm`}>
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser ? 'bg-primary ml-sm' : 'bg-accent mr-sm'
        }`}>
          {isUser ? (
            <User className="w-4 h-4 text-white" />
          ) : (
            <Bot className="w-4 h-4 text-white" />
          )}
        </div>

        {/* Message Content */}
        <div className={`rounded-lg p-md ${
          isUser 
            ? 'bg-primary text-white' 
            : 'bg-surface text-text-primary border border-surface'
        }`}>
          <p className="text-sm leading-relaxed">{message}</p>
          {timestamp && (
            <div className={`flex items-center mt-sm text-xs ${
              isUser ? 'text-blue-100' : 'text-text-secondary'
            }`}>
              <Clock className="w-3 h-3 mr-1" />
              {new Date(timestamp).toLocaleTimeString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentChatBubble;
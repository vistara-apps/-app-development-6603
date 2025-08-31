import React from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useAudioRecording } from '../hooks/useAudioRecording';

export function AudioInputButton({ onAudioRecorded, disabled }) {
  const { isRecording, audioLevel, startRecording, stopRecording } = useAudioRecording();

  const handleClick = async () => {
    if (isRecording) {
      stopRecording();
    } else {
      await startRecording();
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Pulse rings when recording */}
      {isRecording && (
        <>
          <div className="absolute inset-0 rounded-full bg-accent opacity-25 pulse-ring"></div>
          <div className="absolute inset-0 rounded-full bg-accent opacity-25 pulse-ring" style={{ animationDelay: '1s' }}></div>
        </>
      )}
      
      {/* Audio level indicator */}
      {isRecording && (
        <div 
          className="absolute inset-0 rounded-full bg-accent transition-all duration-75"
          style={{ 
            transform: `scale(${1 + audioLevel * 0.5})`,
            opacity: 0.3 
          }}
        />
      )}

      <button
        onClick={handleClick}
        disabled={disabled}
        className={`
          relative z-10 w-20 h-20 rounded-full flex items-center justify-center
          transition-all duration-200 ease-in-out
          ${isRecording 
            ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/25' 
            : 'bg-accent hover:bg-accent/80 shadow-lg shadow-accent/25'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
        `}
      >
        {isRecording ? (
          <MicOff className="w-8 h-8 text-white" />
        ) : (
          <Mic className="w-8 h-8 text-white" />
        )}
      </button>
      
      <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm text-text-secondary">
        {isRecording ? 'Recording...' : 'Tap to speak'}
      </div>
    </div>
  );
}
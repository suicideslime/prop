import React from 'react'

interface LoadingProps {
  variant?: 'fullscreen' | 'overlay' | 'inline';
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

function Loading({ 
  variant = 'fullscreen', 
  size = 'md', 
  text = 'Loading...',
  className = ''
}: LoadingProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  const containerClasses = {
    fullscreen: 'flex items-center justify-center min-h-screen',
    overlay: 'absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center rounded-lg z-10 animate-pulse',
    inline: 'flex items-center justify-center'
  };

  return (
    <div className={`${containerClasses[variant]} ${className}`}>
      <div className="flex flex-col items-center gap-2">
        <div className={`loader ${sizeClasses[size]}`}></div>
        {text && (
          <p className="text-sm text-muted-foreground font-medium">{text}</p>
        )}
      </div>
    </div>
  )
}

export default Loading
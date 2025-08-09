
'use client';

import { type ReactNode } from 'react';

interface HeaderProps {
  saveFrameButton: ReactNode;
  openUrl: (url: string) => void;
}

export function Header({ saveFrameButton, openUrl }: HeaderProps) {
  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-4xl">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-text">Bookly Lite</h1>
            <p className="text-xs text-text-secondary">Simple Scheduling</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {saveFrameButton}
          <button
            onClick={() => openUrl('https://base.org')}
            className="text-xs text-text-secondary hover:text-text transition-colors"
          >
            Built on Base
          </button>
        </div>
      </div>
    </header>
  );
}

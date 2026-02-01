import React from 'react';
import { Sidebar } from './Sidebar';
import { SearchBar } from './SearchBar';

interface AppLayoutProps {
    children: React.ReactNode;
    rightPanel?: React.ReactNode;
    onOpenAI?: () => void;
    currentView?: 'discover' | 'moodboard';
    onNavigate?: (view: 'discover' | 'moodboard') => void;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children, rightPanel, onOpenAI, currentView, onNavigate }) => {
    return (
        <div className="flex h-screen bg-background overflow-hidden selection:bg-blue-500/30">
            <Sidebar onGenerateClick={onOpenAI} currentView={currentView} onNavigate={onNavigate} />

            <main className="flex-1 flex flex-col min-w-0">
                <header className="h-20 flex items-center px-8 border-b border-border bg-background/80 backdrop-blur-md z-10 sticky top-0">
                    <SearchBar />
                </header>

                <div className="flex-1 overflow-y-auto p-8 relative">
                    <div className="max-w-7xl mx-auto w-full">
                        {children}
                    </div>
                </div>
            </main>

            {rightPanel && (
                <aside className="w-80 bg-surface border-l border-border h-full overflow-y-auto shrink-0 z-20 shadow-xl">
                    {rightPanel}
                </aside>
            )}
        </div>
    );
};

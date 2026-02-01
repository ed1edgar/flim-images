import React from 'react';
import { LayoutGrid, Image, Layers, Settings, User, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

interface SidebarProps {
    className?: string;
    onGenerateClick?: () => void;
    currentView?: 'discover' | 'moodboard';
    onNavigate?: (view: 'discover' | 'moodboard') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ className, onGenerateClick, currentView, onNavigate }) => {
    return (
        <aside className={cn("flex flex-col h-screen w-64 bg-surface border-r border-border p-4 text-primary", className)}>
            <div className="mb-8 px-2 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="font-bold text-white text-xl">F</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight">Flim.ai</h1>
            </div>

            <nav className="flex-1 space-y-2">
                <NavItem
                    icon={<LayoutGrid size={20} />}
                    label="Discover"
                    active={currentView === 'discover'}
                    onClick={() => onNavigate?.('discover')}
                />
                <NavItem icon={<Sparkles size={20} />} label="AI Generator" onClick={onGenerateClick} />
                <NavItem icon={<Image size={20} />} label="My Generations" />
                <NavItem
                    icon={<Layers size={20} />}
                    label="Moodboards"
                    active={currentView === 'moodboard'}
                    onClick={() => onNavigate?.('moodboard')}
                />
            </nav>

            <div className="mt-auto space-y-2 pt-4 border-t border-border">
                <NavItem icon={<Settings size={20} />} label="Settings" />
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-surfaceHighlight cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center">
                        <User size={16} className="text-white" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="text-sm font-medium truncate">Creator</p>
                        <p className="text-xs text-secondary truncate">Free Plan</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex items-center gap-3 w-full p-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                active
                    ? "bg-surfaceHighlight text-white shadow-sm"
                    : "text-secondary hover:text-white hover:bg-surfaceHighlight/50"
            )}
        >
            {icon}
            <span>{label}</span>
            {active && <div className="ml-auto w-1.5 h-1.5 bg-blue-500 rounded-full" />}
        </button>
    );
};

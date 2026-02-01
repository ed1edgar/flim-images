import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

export const SearchBar: React.FC = () => {
    return (
        <div className="relative w-full max-w-2xl group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-secondary group-focus-within:text-blue-500 transition-colors">
                <Search size={20} />
            </div>
            <input
                type="text"
                placeholder="Search for 'cinematic lighting', 'sci-fi', 'wes anderson'..."
                className="w-full h-12 pl-12 pr-12 bg-surfaceHighlight border border-border rounded-xl text-primary placeholder-secondary focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all font-medium"
            />
            <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-secondary hover:text-white transition-colors">
                <div className="p-1.5 hover:bg-surface rounded-lg transition-colors">
                    <SlidersHorizontal size={18} />
                </div>
            </button>
        </div>
    );
};

import React, { useState } from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ImageAsset } from '../../services/mockData';

interface ReferenceCardProps {
    image: ImageAsset;
    onAddToMoodboard?: (image: ImageAsset) => void;
}

export const ReferenceCard: React.FC<ReferenceCardProps> = ({ image, onAddToMoodboard }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div
            className="relative group rounded-xl overflow-hidden bg-surface mb-4 break-inside-avoid"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div
                className={`w-full transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0 bg-surfaceHighlight animate-pulse min-h-[200px]'}`}
            >
                <img
                    src={image.thumbnail}
                    alt={image.title}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                    onLoad={() => setIsLoaded(true)}
                />
            </div>

            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/40 flex flex-col justify-between p-3"
                    >
                        <div className="flex justify-end">
                            <button className="p-2 bg-black/50 hover:bg-white/20 rounded-lg text-white backdrop-blur-sm transition-colors">
                                <MoreHorizontal size={18} />
                            </button>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="text-white text-xs font-medium px-2 py-1 bg-black/50 rounded-md backdrop-blur-sm">
                                {image.category}
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onAddToMoodboard?.(image);
                                }}
                                className="p-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                            >
                                <Plus size={20} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

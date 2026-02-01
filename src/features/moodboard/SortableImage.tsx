import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { ImageAsset } from '../../services/mockData';
import { X } from 'lucide-react';

interface SortableImageProps {
    id: string;
    image: ImageAsset;
    onRemove: (id: string) => void;
}

export const SortableImage: React.FC<SortableImageProps> = ({ id, image, onRemove }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className="relative group cursor-move bg-surface aspect-square rounded-xl overflow-hidden border border-border hover:border-blue-500/50 transition-colors"
        >
            <img src={image.thumbnail} alt={image.title} className="w-full h-full object-cover pointer-events-none" />

            <button
                onClick={(e) => {
                    e.preventDefault();
                    console.log("Remove clicked for", id);
                    onRemove(id);
                }}
                onPointerDown={(e) => e.stopPropagation()}
                className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500"
            >
                <X size={14} />
            </button>
        </div>
    );
};

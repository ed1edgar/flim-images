import React from 'react';
import { ReferenceCard } from './ReferenceCard';
import type { ImageAsset } from '../../services/mockData';

interface MasonryGridProps {
    images: ImageAsset[];
    onAddToMoodboard?: (image: ImageAsset) => void;
}

export const MasonryGrid: React.FC<MasonryGridProps> = ({ images, onAddToMoodboard }) => {

    return (
        <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
            {images.map((image) => (
                <ReferenceCard
                    key={image.id}
                    image={image}
                    onAddToMoodboard={onAddToMoodboard}
                />
            ))}
        </div>
    );
};

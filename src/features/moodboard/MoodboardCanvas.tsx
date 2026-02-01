import React from 'react';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    rectSortingStrategy,
} from '@dnd-kit/sortable';
import { SortableImage } from './SortableImage';
import type { ImageAsset } from '../../services/mockData';

interface MoodboardCanvasProps {
    items: ImageAsset[];
    setItems: React.Dispatch<React.SetStateAction<ImageAsset[]>>;
}

export const MoodboardCanvas: React.FC<MoodboardCanvasProps> = ({ items, setItems }) => {
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            setItems((items) => {
                const oldIndex = items.findIndex((item) => item.id === active.id);
                const newIndex = items.findIndex((item) => item.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    }

    const handleRemove = (id: string) => {
        setItems(items => items.filter(item => item.id !== id));
    }

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-96 border-2 border-dashed border-border rounded-2xl text-secondary">
                <p>Your moodboard is empty.</p>
                <p className="text-sm">Add images from the 'Discover' tab.</p>
            </div>
        )
    }

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={items.map(i => i.id)}
                strategy={rectSortingStrategy}
            >
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {items.map((item) => (
                        <SortableImage key={item.id} id={item.id} image={item} onRemove={handleRemove} />
                    ))}
                </div>
            </SortableContext>
        </DndContext>
    );
};

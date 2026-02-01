import { useState, useEffect } from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { MasonryGrid } from './features/library/MasonryGrid';
import { AIPanel } from './features/generator/AIPanel';
import { MoodboardCanvas } from './features/moodboard/MoodboardCanvas';
import { generateMockImages, type ImageAsset } from './services/mockData';

function App() {
  const [images, setImages] = useState<ImageAsset[]>([]);
  const [moodboardItems, setMoodboardItems] = useState<ImageAsset[]>([]);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'discover' | 'moodboard'>('discover');

  useEffect(() => {
    setImages(generateMockImages(30));
  }, []);

  const handleGenerate = (url: string, prompt: string) => {
    const newImage: ImageAsset = {
      id: `gen-${Date.now()}`,
      url: url,
      thumbnail: url,
      title: prompt,
      category: 'Generated',
      width: 1024,
      height: 1024
    };
    // Add to library AND moodboard
    setImages(prev => [newImage, ...prev]);
    setMoodboardItems(prev => [newImage, ...prev]);
  };

  const addToMoodboard = (image: ImageAsset) => {
    // Avoid duplicates based on ID
    if (!moodboardItems.find(i => i.id === image.id)) {
      setMoodboardItems(prev => [...prev, image]);
    }
    // Optional: switch to moodboard view or show toast?
    // For now, let's just stay on discover but maybe flash a badge.
  };

  return (
    <AppLayout
      rightPanel={isAIPanelOpen ? <AIPanel onClose={() => setIsAIPanelOpen(false)} onGenerate={handleGenerate} /> : null}
      onOpenAI={() => setIsAIPanelOpen(true)}
      currentView={currentView}
      onNavigate={setCurrentView}
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            {currentView === 'discover' ? 'Discover' : 'My Moodboard'}
          </h2>
          <p className="text-secondary">
            {currentView === 'discover'
              ? 'Explore 1.5M+ curated visual references.'
              : `${moodboardItems.length} items collected.`}
          </p>
        </div>
      </div>

      {currentView === 'discover' ? (
        <MasonryGrid images={images} onAddToMoodboard={addToMoodboard} />
      ) : (
        <MoodboardCanvas items={moodboardItems} setItems={setMoodboardItems} />
      )}
    </AppLayout>
  );
}

export default App;

import React, { useState } from 'react';
import { X, Sparkles, Wand2, Settings2 } from 'lucide-react';
import { STYLES, generateImage, initializeGemini } from '../../services/ai/gemini';
import { cn } from '../../utils/cn';

interface AIPanelProps {
    onClose: () => void;
    onGenerate: (imageUrl: string, prompt: string) => void;
}

export const AIPanel: React.FC<AIPanelProps> = ({ onClose, onGenerate }) => {
    const [prompt, setPrompt] = useState('');
    const [selectedStyle, setSelectedStyle] = useState<string>('Cinematic');
    const [isGenerating, setIsGenerating] = useState(false);
    const [apiKey, setApiKey] = useState('');
    const [hasKey, setHasKey] = useState(false);

    const handleGenerate = async () => {
        if (!prompt) return;

        setIsGenerating(true);
        try {
            if (!hasKey && apiKey) {
                initializeGemini(apiKey);
                setHasKey(true);
            }

            // Mocking the wait time content for effect
            await new Promise(resolve => setTimeout(resolve, 2000));

            const imageUrl = await generateImage({ prompt, style: selectedStyle });
            onGenerate(imageUrl, prompt);
        } catch (error) {
            console.error(error);
            alert("Failed to generate. Check console/API Key.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-surface text-primary">
            <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="font-semibold flex items-center gap-2">
                    <Sparkles size={18} className="text-blue-500" />
                    AI Generator
                </h3>
                <button onClick={onClose} className="p-1 hover:bg-surfaceHighlight rounded-lg transition-colors">
                    <X size={20} />
                </button>
            </div>

            <div className="p-4 flex-1 space-y-6 overflow-y-auto">

                {!hasKey && (
                    <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                        <label className="text-xs font-medium text-blue-400 mb-1 block">Gemini API Key</label>
                        <input
                            type="password"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="Enter API Key to start"
                            className="w-full bg-surfaceHighlight border-none rounded-lg text-sm px-3 py-2 focus:ring-1 focus:ring-blue-500"
                        />
                    </div>
                )}

                <div className="space-y-2">
                    <label className="text-sm font-medium text-secondary">Prompt</label>
                    <textarea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe what you want to see..."
                        className="w-full h-32 bg-surfaceHighlight border border-border rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-secondary flex items-center gap-2">
                        <Settings2 size={14} />
                        Style Preset
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        {Object.keys(STYLES).map((style) => (
                            <button
                                key={style}
                                onClick={() => setSelectedStyle(style)}
                                className={cn(
                                    "p-2 text-xs font-medium rounded-lg border transition-all truncate",
                                    selectedStyle === style
                                        ? "bg-blue-600/20 border-blue-500/50 text-blue-400"
                                        : "bg-surfaceHighlight border-transparent text-secondary hover:text-white"
                                )}
                            >
                                {style}
                            </button>
                        ))}
                    </div>
                </div>

            </div>

            <div className="p-4 border-t border-border">
                <button
                    onClick={handleGenerate}
                    disabled={isGenerating || (!prompt && !apiKey)}
                    className="w-full py-3 bg-white text-black font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isGenerating ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                            Generating...
                        </>
                    ) : (
                        <>
                            <Wand2 size={18} />
                            Generate
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

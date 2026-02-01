export interface ImageAsset {
    id: string;
    url: string;
    thumbnail: string;
    title: string;
    category: string;
    width: number;
    height: number;
}

const CATEGORIES = ['Sci-Fi', 'Film Noir', 'Cyberpunk', 'Wes Anderson', 'Giallo', 'Anime', 'Documentary'];

function getRandomSize() {
    const aspects = [[16, 9], [4, 3], [3, 4], [1, 1]];
    const aspect = aspects[Math.floor(Math.random() * aspects.length)];
    return { width: aspect[0] * 100, height: aspect[1] * 100 };
}

export const generateMockImages = (count: number = 20): ImageAsset[] => {
    return Array.from({ length: count }).map((_, i) => {
        const { width, height } = getRandomSize();
        // Using simple deterministic ids for stable rendering in dev
        const id = `img-${i}-${Date.now()}`;
        return {
            id,
            url: `https://picsum.photos/${width * 2}/${height * 2}?random=${i}`,
            thumbnail: `https://picsum.photos/${width}/${height}?random=${i}`,
            title: `Reference ${i + 1}`,
            category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
            width,
            height
        };
    });
};

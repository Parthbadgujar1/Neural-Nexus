// src/lib/news-data.ts
export type NewsArticle = {
  id: string;
  title: string;
  description: string;
  source: string;
  imageUrl: string;
  imageHint: string;
  url: string;
};

export const newsData: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Breakthrough in Renewable Energy Storage',
    description:
      'Scientists have developed a new battery technology that could revolutionize how we store and use renewable energy, making it more affordable and accessible.',
    source: 'Tech Insights',
    imageUrl: 'https://picsum.photos/seed/news1/600/400',
    imageHint: 'solar panels',
    url: '#',
  },
  {
    id: 'news-2',
    title: 'Global Markets React to Economic Summit',
    description:
      'Leaders from around the world gathered to discuss economic policy, leading to significant shifts in global markets and currency valuations.',
    source: 'Financial Times',
    imageUrl: 'https://picsum.photos/seed/news2/600/400',
    imageHint: 'stock market',
    url: '#',
  },
  {
    id: 'news-3',
    title: 'New Discoveries in Deep Space Exploration',
    description:
      'A new exoplanet with potential for liquid water has been discovered, exciting the scientific community about the possibility of extraterrestrial life.',
    source: 'Science Today',
    imageUrl: 'https://picsum.photos/seed/news3/600/400',
    imageHint: 'galaxy nebula',
    url: '#',
  },
  {
    id: 'news-4',
    title: 'The Rise of AI in Modern Healthcare',
    description:
      'Artificial intelligence is being used to diagnose diseases earlier and more accurately, transforming patient outcomes and the healthcare industry.',
    source: 'Health & Tech',
    imageUrl: 'https://picsum.photos/seed/news4/600/400',
    imageHint: 'doctor AI',
    url: '#',
  },
  {
    id: 'news-5',
    title: 'Cultural Festival Celebrates Global Diversity',
    description:
      'The annual international arts and culture festival drew millions of visitors, showcasing music, dance, and traditions from over 100 countries.',
    source: 'Global Arts',
    imageUrl: 'https://picsum.photos/seed/news5/600/400',
    imageHint: 'cultural festival',
    url: '#',
  },
  {
    id: 'news-6',
    title: 'Advancements in Sustainable Agriculture',
    description:
      'New farming techniques are helping to reduce water usage and improve crop yields, paving the way for a more sustainable food future.',
    source: 'Eco Watch',
    imageUrl: 'https://picsum.photos/seed/news6/600/400',
    imageHint: 'sustainable farm',
    url: '#',
  },
];

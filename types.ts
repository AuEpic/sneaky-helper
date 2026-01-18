
export type Category = 'Mushrooms' | 'Caches' | 'DinoBones' | 'Cassettes' | 'Fish' | 'MapPieces' | 'Telephones';

export interface Collectible {
  id: string;
  name: string;
  location: string;
  description: string;
  rarity?: 'Common' | 'Rare' | 'Legendary' | 'Seasonal';
  requirements?: string;
  extraInfo?: string; // For things like the actual phone number
}

export interface UserProgress {
  collectedIds: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type ItemCategory = 
  | 'backpack'
  | 'keys'
  | 'wallet'
  | 'laptop'
  | 'phone'
  | 'luggage'
  | 'bicycle'
  | 'vehicle'
  | 'pet'
  | 'jacket'
  | 'other';

export type ItemStatus = 'SAFE' | 'LOST' | 'RECOVERED';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: number;
}

export interface BelongingItem {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
  ownerName: string;
  ownerEmail?: string;
  ownerContactHidden: boolean;
  privacyInstructions: string;
  rewardText?: string;
  licensePlate?: string;
  status: ItemStatus;
  createdAt: number;
  lostAt?: number;
  recoveredAt?: number;
  secretPin?: string;
  imageUrl?: string;
}

export interface FoundReport {
  id: string;
  itemId: string;
  timestamp: number;
  locationName: string;
  latitude?: number;
  longitude?: number;
  message: string;
  finderAlias: string;
  finderContact?: string;
  imageUrl?: string;
  status: 'OPEN' | 'RESOLVED';
  isUrgentBlocking?: boolean;
}

export interface ChatMessage {
  id: string;
  reportId: string;
  itemId: string;
  sender: 'OWNER' | 'FINDER';
  senderAlias: string;
  text: string;
  timestamp: number;
}

export interface ActivityLog {
  id: string;
  itemId: string;
  timestamp: number;
  type: 'REGISTERED' | 'MARKED_LOST' | 'REPORTED_FOUND' | 'CHAT_SENT' | 'RECOVERED';
  title: string;
  description: string;
}

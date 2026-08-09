import type { BelongingItem, FoundReport, ChatMessage, ActivityLog, User } from '../types';

const STORAGE_KEYS = {
  ITEMS: 'lostloop_items_v1',
  REPORTS: 'lostloop_reports_v1',
  MESSAGES: 'lostloop_messages_v1',
  ACTIVITIES: 'lostloop_activities_v1',
  AUTH_USER: 'lostloop_auth_user_v1',
  USERS: 'lostloop_users_v1',
};

const DEFAULT_USER: User = {
  id: 'usr-alex-01',
  email: 'alex@lostloop.io',
  name: 'Alex R.',
  createdAt: Date.now() - 86400000 * 30,
};

const DEFAULT_ITEMS: BelongingItem[] = [
  {
    id: 'item-vehicle-04',
    name: 'Tesla Model 3 (Space Black)',
    category: 'vehicle',
    description: 'Electric sedan parked near Tech Park Gate B. Custom LostLoop windshield QR tag.',
    ownerName: 'Alex R.',
    ownerEmail: 'alex@lostloop.io',
    ownerContactHidden: true,
    licensePlate: 'DEV-9090',
    privacyInstructions: 'If my vehicle is blocking your way or driveway, please scan this QR code to alert me instantly so I can move it!',
    status: 'SAFE',
    createdAt: Date.now() - 86400000 * 2,
  },
  {
    id: 'item-backpack-01',
    name: 'North Face Matte Black Backpack',
    category: 'backpack',
    description: 'Waterproof commuter bag with laptop sleeve & red carabiner keychain.',
    ownerName: 'Alex R.',
    ownerEmail: 'alex@lostloop.io',
    ownerContactHidden: true,
    privacyInstructions: 'If found, please leave at nearest customer desk or message below.',
    rewardText: '$50 Reward upon safe return',
    status: 'LOST',
    createdAt: Date.now() - 86400000 * 3,
    lostAt: Date.now() - 3600000 * 4,
  },
  {
    id: 'item-macbook-02',
    name: 'MacBook Pro 16" (Space Grey)',
    category: 'laptop',
    description: 'Space grey metal laptop with custom Devengers sticker on top right lid.',
    ownerName: 'Alex R.',
    ownerEmail: 'alex@lostloop.io',
    ownerContactHidden: true,
    privacyInstructions: 'Contains hackathon project code! Please report location immediately.',
    rewardText: '$100 Reward',
    status: 'SAFE',
    createdAt: Date.now() - 86400000 * 10,
  },
  {
    id: 'item-keys-03',
    name: 'Leather Keyring & House Keys',
    category: 'keys',
    description: 'Tan leather loop with 4 house keys and a blue fob.',
    ownerName: 'Alex R.',
    ownerEmail: 'alex@lostloop.io',
    ownerContactHidden: true,
    privacyInstructions: 'Please drop at main gate security desk or send message.',
    status: 'SAFE',
    createdAt: Date.now() - 86400000 * 15,
  }
];

const DEFAULT_REPORTS: FoundReport[] = [
  {
    id: 'report-01',
    itemId: 'item-backpack-01',
    timestamp: Date.now() - 1800000,
    locationName: 'Innovation Hub - 2nd Floor Lounge near Espresso Machine',
    latitude: 37.7749,
    longitude: -122.4194,
    message: 'Hey Alex! I found your black North Face bag sitting on the couch next to charger station #4. It is safe with me!',
    finderAlias: 'Kind Samaritan (Sam)',
    status: 'OPEN',
  }
];

const DEFAULT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-01',
    reportId: 'report-01',
    itemId: 'item-backpack-01',
    sender: 'FINDER',
    senderAlias: 'Sam',
    text: 'Hi Alex! I am staying at the lounge until 5 PM if you want to grab it.',
    timestamp: Date.now() - 1700000,
  },
  {
    id: 'msg-02',
    reportId: 'report-01',
    itemId: 'item-backpack-01',
    sender: 'OWNER',
    senderAlias: 'Alex R. (Owner)',
    text: 'Thank you so much Sam! I am heading down right now from the 3rd floor.',
    timestamp: Date.now() - 1200000,
  }
];

const DEFAULT_ACTIVITIES: ActivityLog[] = [
  {
    id: 'act-01',
    itemId: 'item-backpack-01',
    timestamp: Date.now() - 1800000,
    type: 'REPORTED_FOUND',
    title: 'Item reported found',
    description: 'Kind Samaritan (Sam) reported location at Innovation Hub - 2nd Floor Lounge.',
  },
  {
    id: 'act-02',
    itemId: 'item-backpack-01',
    timestamp: Date.now() - 3600000 * 4,
    type: 'MARKED_LOST',
    title: 'Item marked lost',
    description: 'Owner broadcasted lost alert to QR scanning nodes.',
  },
  {
    id: 'act-03',
    itemId: 'item-backpack-01',
    timestamp: Date.now() - 86400000 * 3,
    type: 'REGISTERED',
    title: 'Item registered',
    description: 'Digital Identity tag item-backpack-01 created.',
  }
];

const channel = typeof window !== 'undefined' && 'BroadcastChannel' in window
  ? new BroadcastChannel('lostloop_channel')
  : null;

class StorageService {
  private listeners: Array<() => void> = [];

  constructor() {
    if (!localStorage.getItem(STORAGE_KEYS.ITEMS)) {
      this.resetToDefaults();
    }

    if (channel) {
      channel.onmessage = () => {
        this.notifyListeners();
      };
    }
  }

  public subscribe(callback: () => void): () => void {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notifyListeners() {
    this.listeners.forEach(cb => cb());
    if (channel) {
      channel.postMessage({ type: 'UPDATE' });
    }
  }

  public resetToDefaults(): void {
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(DEFAULT_ITEMS));
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(DEFAULT_REPORTS));
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(DEFAULT_MESSAGES));
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(DEFAULT_ACTIVITIES));
    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(DEFAULT_USER));
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([DEFAULT_USER]));
    this.notifyListeners();
  }

  // --- AUTHENTICATION ENGINE ---
  public getCurrentUser(): User | null {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
    return raw ? JSON.parse(raw) : null;
  }

  public login(email: string): User {
    const usersRaw = localStorage.getItem(STORAGE_KEYS.USERS);
    const users: User[] = usersRaw ? JSON.parse(usersRaw) : [];
    
    let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      user = {
        id: `usr-${Date.now()}`,
        email: email.trim(),
        name: email.split('@')[0] || 'Item Owner',
        createdAt: Date.now(),
      };
      users.push(user);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
    this.notifyListeners();
    return user;
  }

  public logout(): void {
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    this.notifyListeners();
  }

  // --- ITEMS ---
  public getItems(): BelongingItem[] {
    const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const allItems: BelongingItem[] = raw ? JSON.parse(raw) : [];
    const currentUser = this.getCurrentUser();
    
    if (currentUser) {
      return allItems.filter(i => !i.ownerEmail || i.ownerEmail.toLowerCase() === currentUser.email.toLowerCase());
    }
    return allItems;
  }

  public getItemById(id: string): BelongingItem | undefined {
    const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const allItems: BelongingItem[] = raw ? JSON.parse(raw) : [];
    return allItems.find(item => item.id === id);
  }

  public addItem(itemData: Omit<BelongingItem, 'id' | 'createdAt' | 'status'>): BelongingItem {
    const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const items: BelongingItem[] = raw ? JSON.parse(raw) : [];
    const currentUser = this.getCurrentUser();

    const newItem: BelongingItem = {
      ...itemData,
      id: `item-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      ownerName: currentUser ? currentUser.name : itemData.ownerName || 'Alex R.',
      ownerEmail: currentUser ? currentUser.email : 'alex@lostloop.io',
      status: 'SAFE',
      createdAt: Date.now(),
    };
    items.unshift(newItem);
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));

    const isVeh = newItem.category === 'vehicle' || newItem.category === 'bicycle';
    this.logActivity(newItem.id, 'REGISTERED', isVeh ? 'Vehicle QR Tag Created' : 'Item registered', `Digital Identity tag ${newItem.id} created.`);
    this.notifyListeners();
    return newItem;
  }

  public updateItemStatus(id: string, status: BelongingItem['status']): BelongingItem | undefined {
    const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const items: BelongingItem[] = raw ? JSON.parse(raw) : [];
    const index = items.findIndex(i => i.id === id);
    if (index !== -1) {
      items[index].status = status;
      if (status === 'LOST') {
        items[index].lostAt = Date.now();
        this.logActivity(id, 'MARKED_LOST', 'Item marked lost', 'Owner broadcasted lost alert to QR scanning network.');
      } else if (status === 'RECOVERED') {
        items[index].recoveredAt = Date.now();
        this.logActivity(id, 'RECOVERED', 'Item recovered', 'Reunited safely via LostLoop privacy flow. Reports closed.');
      }
      localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
      this.notifyListeners();
      return items[index];
    }
    return undefined;
  }

  public deleteItem(id: string): void {
    const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
    const items: BelongingItem[] = raw ? JSON.parse(raw) : [];
    const updated = items.filter(i => i.id !== id);
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(updated));
    this.notifyListeners();
  }

  // --- FOUND REPORTS ---
  public getReports(): FoundReport[] {
    const raw = localStorage.getItem(STORAGE_KEYS.REPORTS);
    const reports: FoundReport[] = raw ? JSON.parse(raw) : [];
    const userItems = this.getItems().map(i => i.id);
    return reports.filter(r => userItems.includes(r.itemId));
  }

  public addReport(reportData: Omit<FoundReport, 'id' | 'timestamp' | 'status'>): FoundReport {
    const raw = localStorage.getItem(STORAGE_KEYS.REPORTS);
    const reports: FoundReport[] = raw ? JSON.parse(raw) : [];
    const newReport: FoundReport = {
      ...reportData,
      id: `report-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
      status: 'OPEN',
    };
    reports.unshift(newReport);
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(reports));

    const item = this.getItemById(reportData.itemId);
    if (item && item.status !== 'LOST' && item.category !== 'vehicle') {
      this.updateItemStatus(reportData.itemId, 'LOST');
    }

    const isUrgent = reportData.isUrgentBlocking;
    this.logActivity(
      reportData.itemId,
      'REPORTED_FOUND',
      isUrgent ? '🚨 URGENT PARKING / BLOCKING ALERT' : 'Item reported found',
      `${reportData.finderAlias} reported: "${reportData.message}" at ${reportData.locationName}`
    );

    this.notifyListeners();
    return newReport;
  }

  // --- MESSAGES ---
  public getMessages(reportId: string): ChatMessage[] {
    const raw = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    const all: ChatMessage[] = raw ? JSON.parse(raw) : [];
    return all.filter(m => m.reportId === reportId).sort((a, b) => a.timestamp - b.timestamp);
  }

  public addMessage(msgData: Omit<ChatMessage, 'id' | 'timestamp'>): ChatMessage {
    const raw = localStorage.getItem(STORAGE_KEYS.MESSAGES);
    const all: ChatMessage[] = raw ? JSON.parse(raw) : [];
    const newMsg: ChatMessage = {
      ...msgData,
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      timestamp: Date.now(),
    };
    all.push(newMsg);
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(all));
    this.notifyListeners();
    return newMsg;
  }

  // --- ACTIVITY TIMELINE LOGS ---
  public getActivities(): ActivityLog[] {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    const all: ActivityLog[] = raw ? JSON.parse(raw) : [];
    const userItems = this.getItems().map(i => i.id);
    return all.filter(a => userItems.includes(a.itemId)).sort((a, b) => b.timestamp - a.timestamp);
  }

  private logActivity(itemId: string, type: ActivityLog['type'], title: string, description: string): void {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    const activities: ActivityLog[] = raw ? JSON.parse(raw) : [];
    const newLog: ActivityLog = {
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      itemId,
      timestamp: Date.now(),
      type,
      title,
      description,
    };
    activities.unshift(newLog);
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
  }
}

export const storage = new StorageService();

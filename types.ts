
export enum ThreatLevel {
    CRITICAL = 'Jiddiy',
    HIGH = 'Yuqori',
    MEDIUM = 'Oʻrtacha',
    LOW = 'Past',
    NONE = 'Yoʻq',
}

export enum ContentType {
    TEXT = 'TEXT',
    IMAGE = 'IMAGE',
    VIDEO = 'VIDEO',
    AUDIO = 'AUDIO',
}

export enum PlatformType {
    TELEGRAM = 'TELEGRAM',
    FACEBOOK = 'FACEBOOK',
    YOUTUBE = 'YOUTUBE',
    TIKTOK = 'TIKTOK',
    INSTAGRAM = 'INSTAGRAM',
    ODNOKLASSNIKI = 'ODNOKLASSNIKI',
}

export interface GeoLocation {
    lat: number;
    lon: number;
    city: string;
}

export type ContentStatus = 'Yangi' | 'Koʻrib chiqilmoqda' | 'Hal qilingan';


export interface CollectedContent {
    id: string;
    platform: PlatformType;
    sourceName: string;
    sourceUrl:string;
    author: string;
    content: string;
    contentType: ContentType;
    timestamp: string;
    threatLevel: ThreatLevel;
    threatCategory: string;
    confidence: number;
    tags: string[];
    imageUrl?: string;
    status: ContentStatus;
    location?: GeoLocation;
}

export interface Report {
    id: string;
    title: string;
    createdBy: string;
    createdAt: string;
    format: 'PDF' | 'CSV';
}

export interface AutomatedReport {
    id: string;
    name: string;
    frequency: 'Har kuni' | 'Haftalik' | 'Oylik';
    recipients: string[];
    nextRun: string;
    status: 'FAOL' | 'TO\'XTATILGAN';
}


export interface DataSource {
    id: string;
    name: string;
    url: string;
    platform: PlatformType;
    status: 'FAOL' | 'FAOL EMAS' | 'XATOLIK';
    lastUpdate: string;
    collectionFrequency: string;
}

export interface User {
    id: string;
    name: string;
    role: 'Administrator' | 'Tahlilchi' | 'Nazoratchi';
    email: string;
    lastLogin: string;
}

export enum CaseStatus {
    OPEN = 'Ochiq',
    REVIEW = 'Koʻrib chiqilmoqda',
    CLOSED = 'Yopiq',
}

export interface CaseFile {
    id: string;
    title: string;
    description: string;
    status: CaseStatus;
    createdAt: string;
    assignedTo: string; // User ID
    contentIds: string[];
}


export interface GeminiAnalysisResult {
    threatCategory: string;
    threatLevel: ThreatLevel;
    summary: string;
    keywords: string[];
    confidenceScore: number;
    reasoning: string;
}
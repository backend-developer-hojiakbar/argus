export interface BackendReport {
    id: number;
    chat_id: number;
    chat_title: string;
    chat_link: string;
    chat_type: string;
    participant_count: number | null;
    sender_id: number;
    sender_name: string;
    sender_username: string | null;
    sender_link: string;
    sender_flags: any[];
    message_id: number;
    message_link: string;
    timestamp: string;
    matched_keywords: string[];
    highest_weight: number;
    media_info: string | null;
    forward_info: string | null;
    reply_info: string | null;
    original_post_link: string | null;
    message_text: string;
    stats: any;
    created_at: string;
}

export enum ThreatLevel {
    CRITICAL = 'Jiddiy',
    HIGH = 'Yuqori',
    MEDIUM = 'Oʻrtacha',
    LOW = 'Past',
    NONE = 'Yoʻq',
}

export enum PlatformType {
    TELEGRAM = 'TELEGRAM',
    FACEBOOK = 'FACEBOOK',
    YOUTUBE = 'YOUTUBE',
    TIKTOK = 'TIKTOK',
    INSTAGRAM = 'INSTAGRAM',
    ODNOKLASSNIKI = 'ODNOKLASSNIKI'
}

export enum ContentType {
    TEXT = 'TEXT',
    IMAGE = 'IMAGE',
    VIDEO = 'VIDEO',
}

export type ContentStatus = 'Yangi' | 'Koʻrib chiqilmoqda' | 'Hal qilingan';

export interface CollectedContent {
    id: string;
    platform: PlatformType;
    sourceName: string;
    sourceUrl: string;
    author: string;
    content: string;
    contentType: ContentType;
    timestamp: string;
    threatLevel: ThreatLevel;
    threatCategory: string;
    confidence: number;
    tags: string[];
    status: ContentStatus;
    imageUrl?: string;
    location?: {
        lat: number;
        lon: number;
        city: string;
    };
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
    frequency: string;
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
    email: string;
    role: 'Administrator' | 'Tahlilchi' | 'Nazoratchi';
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
    assignedTo: string;
    contentIds: string[];
}
import { BackendReport, CollectedContent, ThreatLevel, PlatformType, ContentType } from '../types';

const API_BASE_URL = 'https://cyberbot.pythonanywhere.com/api';

function mapReportToContent(report: BackendReport): CollectedContent {
    let threatLevel: ThreatLevel;
    switch (report.highest_weight) {
        case 3: threatLevel = ThreatLevel.CRITICAL; break;
        case 2: threatLevel = ThreatLevel.HIGH; break;
        case 1: threatLevel = ThreatLevel.MEDIUM; break;
        default: threatLevel = ThreatLevel.LOW; break;
    }

    if (report.matched_keywords.length === 0) {
        threatLevel = ThreatLevel.NONE;
    }

    let platform: PlatformType;
    if (report.chat_link && report.chat_link.includes('t.me')) {
        platform = PlatformType.TELEGRAM;
    } else {
        platform = PlatformType.INSTAGRAM;
    }

    return {
        id: String(report.id),
        platform: platform,
        sourceName: report.chat_title,
        sourceUrl: report.chat_link,
        author: report.sender_name,
        content: report.message_text,
        contentType: ContentType.TEXT,
        timestamp: report.created_at,
        threatLevel: threatLevel,
        threatCategory: report.matched_keywords.join(', ') || 'Noma\'lum',
        confidence: report.highest_weight / 3,
        tags: report.matched_keywords,
        status: 'Yangi',
    };
}

export async function fetchRawReports(): Promise<BackendReport[]> {
    try {
        const response = await fetch(`${API_BASE_URL}/reports/`);
        if (!response.ok) {
            throw new Error(`HTTP xatolik! Status: ${response.status}`);
        }
        const data: BackendReport[] = await response.json();
        return data;
    } catch (error) {
        console.error("Xom report'larni yuklashda xatolik:", error);
        throw error;
    }
}

export async function fetchAndProcessContent(): Promise<CollectedContent[]> {
    try {
        const rawReports = await fetchRawReports();
        return rawReports.map(mapReportToContent);
    } catch (error) {
        console.error("Kontentni qayta ishlashda xatolik:", error);
        return [];
    }
}
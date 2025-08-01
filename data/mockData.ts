
import { CollectedContent, Report, DataSource, User, ThreatLevel, ContentType, PlatformType, AutomatedReport, CaseFile, CaseStatus } from '../types';

const generatePastDate = (daysAgo: number): string => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString();
}

export const mockContent: CollectedContent[] = [
    {
        id: '1',
        platform: PlatformType.TELEGRAM,
        sourceName: 'Ozodlik Yangiliklari',
        sourceUrl: 'https://t.me/freedom_news',
        author: 'admin_fn',
        content: 'Ommaviy tartibsizlikka chaqiriqlar kuchaymoqda. Ertaga soat 15:00 da markaziy maydonga yig\'ilamiz! Hamma kelsin!',
        contentType: ContentType.TEXT,
        timestamp: generatePastDate(0),
        threatLevel: ThreatLevel.CRITICAL,
        threatCategory: 'Ommaviy Tartibsizlikka Chaqiriq',
        confidence: 0.95,
        tags: ['tartibsizlik', 'chaqiriq', 'miting'],
        status: 'Yangi',
        location: { lat: 41.2995, lon: 69.2401, city: 'Toshkent' },
    },
    {
        id: '2',
        platform: PlatformType.FACEBOOK,
        sourceName: 'John Doe',
        sourceUrl: 'https://facebook.com/johndoe',
        author: 'John Doe',
        content: 'Ta\'tilda olgan ajoyib suratlarimni ko\'ring!',
        contentType: ContentType.IMAGE,
        timestamp: generatePastDate(1),
        threatLevel: ThreatLevel.NONE,
        threatCategory: 'Yoʻq',
        confidence: 0.99,
        tags: ['tatil', 'rasm', 'sayohat'],
        imageUrl: 'https://picsum.photos/seed/vacation/600/400',
        status: 'Hal qilingan',
    },
    {
        id: '3',
        platform: PlatformType.YOUTUBE,
        sourceName: 'Texnika Sharhlari',
        sourceUrl: 'https://youtube.com/watch?v=xyz',
        author: 'TechGuru',
        content: 'Ushbu yangi gadjet hamma narsani o\'zgartiradi. Ammo uning maxfiy hukumat tomonidan moliyalashtirilgani haqida mish-mishlar bor. Bu josuslik vositasimi? #chuqur_davlat #fitna',
        contentType: ContentType.VIDEO,
        timestamp: generatePastDate(2),
        threatLevel: ThreatLevel.MEDIUM,
        threatCategory: 'Dezinformatsiya',
        confidence: 0.78,
        tags: ['dezinformatsiya', 'gadjet', 'fitna'],
        imageUrl: 'https://picsum.photos/seed/gadget/600/400',
        status: 'Koʻrib chiqilmoqda',
        location: { lat: 39.9042, lon: 116.4074, city: 'Pekin' }
    },
    {
        id: '4',
        platform: PlatformType.TIKTOK,
        sourceName: 'Dancer123',
        sourceUrl: 'https://tiktok.com/@dancer123/video/123',
        author: 'Dancer123',
        content: 'Yangi raqs chellenji! #raqs #qiziqarli',
        contentType: ContentType.VIDEO,
        timestamp: generatePastDate(3),
        threatLevel: ThreatLevel.NONE,
        threatCategory: 'Yoʻq',
        confidence: 1.0,
        tags: ['raqs', 'chellenj'],
        imageUrl: 'https://picsum.photos/seed/dance/600/400',
        status: 'Hal qilingan',
    },
    {
        id: '5',
        platform: PlatformType.TELEGRAM,
        sourceName: 'Anonim Guruh',
        sourceUrl: 'https://t.me/secret_group',
        author: 'user_x',
        content: 'Dushmanlarimiz hujumga tayyorlanmoqda. Biz birinchi zarba berishimiz kerak. Bu barcha vatanparvarlar uchun qurollanishga chaqiriqdir.',
        contentType: ContentType.TEXT,
        timestamp: generatePastDate(4),
        threatLevel: ThreatLevel.HIGH,
        threatCategory: 'Terrorizm',
        confidence: 0.91,
        tags: ['terrorizm', 'hujum', 'qurol'],
        status: 'Yangi',
        location: { lat: 40.4168, lon: -3.7038, city: 'Madrid' }
    },
    {
        id: '6',
        platform: PlatformType.INSTAGRAM,
        sourceName: 'Sog\'lom Retseptlar',
        sourceUrl: 'https://instagram.com/p/Cxyz',
        author: 'ChefAnna',
        content: 'Mazzali va sog\'lom smuzi retsepti! #soglom #ovqat #retsept',
        contentType: ContentType.IMAGE,
        timestamp: generatePastDate(5),
        threatLevel: ThreatLevel.NONE,
        threatCategory: 'Yoʻq',
        confidence: 0.98,
        tags: ['ovqat', 'retsept'],
        imageUrl: 'https://picsum.photos/seed/food/600/400',
        status: 'Hal qilingan',
    },
    {
        id: '7',
        platform: PlatformType.FACEBOOK,
        sourceName: 'Siyosat Bugun',
        sourceUrl: 'https://facebook.com/politicstoday',
        author: 'AnalystX',
        content: 'Bu siyosatchi xoin va mamlakatimizni sotmoqda. Biz uning kimligini fosh qilishimiz kerak.',
        contentType: ContentType.TEXT,
        timestamp: generatePastDate(0),
        threatLevel: ThreatLevel.LOW,
        threatCategory: 'Nafrat Nutqi',
        confidence: 0.65,
        tags: ['siyosat', 'xoin', 'fosh_qilish'],
        status: 'Koʻrib chiqilmoqda',
    },
    {
        id: '8',
        platform: PlatformType.TELEGRAM,
        sourceName: 'Ozodlik Yangiliklari',
        sourceUrl: 'https://t.me/freedom_news',
        author: 'admin_fn',
        content: 'Davlat to\'ntarishiga tayyorgarlik ko\'rilmoqda. Barcha vatanparvarlar birlashishi kerak!',
        contentType: ContentType.TEXT,
        timestamp: generatePastDate(7),
        threatLevel: ThreatLevel.CRITICAL,
        threatCategory: 'Ekstremizm',
        confidence: 0.98,
        tags: ['to\'ntarish', 'ekstremizm', 'chaqiriq'],
        status: 'Yangi',
        location: { lat: 41.2995, lon: 69.2401, city: 'Toshkent' },
    },
    {
        id: '9',
        platform: PlatformType.YOUTUBE,
        sourceName: 'Global Fitnalar',
        sourceUrl: 'https://youtube.com/watch?v=abc',
        author: 'TruthSeeker',
        content: 'Yaqinda bo\'lib o\'tgan saylov keng tarqalgan firibgarlik yo\'li bilan o\'g\'irlangan. Mana "isbot".',
        contentType: ContentType.VIDEO,
        timestamp: generatePastDate(10),
        threatLevel: ThreatLevel.HIGH,
        threatCategory: 'Dezinformatsiya',
        confidence: 0.85,
        tags: ['saylov', 'firibgarlik', 'dezinformatsiya'],
        imageUrl: 'https://picsum.photos/seed/election/600/400',
        status: 'Koʻrib chiqilmoqda',
    },
    {
        id: '10',
        platform: PlatformType.FACEBOOK,
        sourceName: 'Mahalliy Hamjamiyat Guruxi',
        sourceUrl: 'https://facebook.com/groups/local',
        author: 'ConcernedCitizen',
        content: 'Kechasi mahallamizda shubhali odamlar aylanib yuribdi. Hamma eshiklarini qulflasin.',
        contentType: ContentType.TEXT,
        timestamp: generatePastDate(12),
        threatLevel: ThreatLevel.LOW,
        threatCategory: 'Shubhali Faoliyat',
        confidence: 0.70,
        tags: ['shubhali', 'mahalla', 'xavfsizlik'],
        status: 'Hal qilingan',
        location: { lat: 34.0522, lon: -118.2437, city: 'Los-Anjeles' }
    }
];

export const mockReports: Report[] = [
    { id: 'rep1', title: 'Kunlik Tahdidlar Xulosasi - 2025-07-28', createdBy: 'Tahlilchi 1', createdAt: '2025-07-29', format: 'PDF' },
    { id: 'rep2', title: 'Haftalik Dezinformatsiya Trendlari', createdBy: 'Tahlilchi 2', createdAt: '2025-07-28', format: 'PDF' },
    { id: 'rep3', title: 'Jiddiy Hodisalar Ma\'lumotlarini Eksport Qilish', createdBy: 'Admin', createdAt: '2025-07-27', format: 'CSV' },
    { id: 'rep4', title: 'Oylik Manbalar Faoliyati', createdBy: 'Nazoratchi', createdAt: '2025-07-26', format: 'PDF' },
];

export const mockAutomatedReports: AutomatedReport[] = [
    { id: 'arep1', name: 'Kunlik Jiddiy Tahdidlar Hisoboti', frequency: 'Har kuni', recipients: ['g.smith@argus.gov', 'security.team@argus.gov'], nextRun: 'Ertaga, 08:00', status: 'FAOL' },
    { id: 'arep2', name: 'Haftalik Dezinformatsiya Dayjesti', frequency: 'Haftalik', recipients: ['analysis.dept@argus.gov'], nextRun: 'Keyingi Dushanba, 09:00', status: 'FAOL' },
    { id: 'arep3', name: 'Oylik Faoliyat Hisoboti', frequency: 'Oylik', recipients: ['management@argus.gov'], nextRun: 'Keyingi oyning 1-sanasi, 10:00', status: 'TO\'XTATILGAN' },
];

export const mockSources: DataSource[] = [
    { id: 'src1', name: 'Ozodlik Yangiliklari', url: 'https://t.me/freedom_news', platform: PlatformType.TELEGRAM, status: 'FAOL', lastUpdate: '2025-07-29 10:30', collectionFrequency: '5 daq' },
    { id: 'src2', name: 'Texnika Sharhlari', url: 'https://youtube.com/c/techreviews', platform: PlatformType.YOUTUBE, status: 'FAOL', lastUpdate: '2025-07-29 09:15', collectionFrequency: '1 soat' },
    { id: 'src3', name: 'Umumiy Muhokama (FB)', url: 'https://facebook.com/groups/gendisc', platform: PlatformType.FACEBOOK, status: 'FAOL EMAS', lastUpdate: '2025-07-25 12:00', collectionFrequency: '1 kun' },
    { id: 'src4', name: 'Anonim Guruh', url: 'https://t.me/secret_group', platform: PlatformType.TELEGRAM, status: 'FAOL', lastUpdate: '2025-07-29 10:35', collectionFrequency: 'Real vaqtda' },
    { id: 'src5', name: 'Ishlamaydigan Manba', url: 'http://example.com/broken', platform: PlatformType.TIKTOK, status: 'XATOLIK', lastUpdate: '2025-07-28 14:00', collectionFrequency: '30 daq' },
];

export const mockUsers: User[] = [
    { id: 'usr1', name: 'Admin Foydalanuvchi', role: 'Administrator', email: 'admin@argus.gov', lastLogin: '2025-07-29 08:15' },
    { id: 'usr2', name: 'Jon Tahlilchi', role: 'Tahlilchi', email: 'j.analyst@argus.gov', lastLogin: '2025-07-29 10:20' },
    { id: 'usr3', name: 'Jeyn Operator', role: 'Tahlilchi', email: 'j.operator@argus.gov', lastLogin: '2025-07-29 10:45' },
    { id: 'usr4', name: 'General Smit', role: 'Nazoratchi', email: 'g.smith@argus.gov', lastLogin: '2025-07-28 17:00' },
];

export const mockCases: CaseFile[] = [
    {
        id: 'case1',
        title: '"Ozodlik Yangiliklari" Faoliyatini Tergov Qilish',
        description: '"Ozodlik Yangiliklari" Telegram kanalidan va unga aloqador shaxslardan kelib chiqayotgan barcha tahdidli kontentni birlashtirish uchun ish fayli.',
        status: CaseStatus.REVIEW,
        createdAt: generatePastDate(8),
        assignedTo: 'usr2', // Jon Tahlilchi
        contentIds: ['1', '8'],
    },
    {
        id: 'case2',
        title: 'Dezinformatsiya Kampaniyasini Tahlil Qilish',
        description: 'Saylovlardagi firibgarlik bilan bog\'liq dezinformatsiyaning tarqalishini kuzatish va tahlil qilish.',
        status: CaseStatus.OPEN,
        createdAt: generatePastDate(10),
        assignedTo: 'usr3', // Jeyn Operator
        contentIds: ['3', '9'],
    },
     {
        id: 'case3',
        title: 'Madrid Terrorizmga Qurolli Chaqiriq',
        description: 'Madrid shahridan kelib chiqqan, shaxsiy Telegram guruhida joylashtirilgan qurollanishga to\'g\'ridan-to\'g\'ri chaqiriqni tergov qilish.',
        status: CaseStatus.OPEN,
        createdAt: generatePastDate(4),
        assignedTo: 'usr2',
        contentIds: ['5'],
    }
];
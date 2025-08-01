
import React from 'react';

export const ICONS = {
    dashboard: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />,
    trends: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />,
    network: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.86 13.82 9 14.39 9 15a4 4 0 01-8 0c0-1.01.323-1.938.868-2.73M15.316 6.658C15.14 6.18 15 5.61 15 5a4 4 0 00-8 0c0 1.01.323 1.938.868 2.73m0 0l6.58 3.947m-6.58-3.947L8.684 2.73" />,
    analysis: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
    cases: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />,
    reports: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />,
    sources: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />,
    settings: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" />,
    logout: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />,
    bell: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />,
    pdf: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />,
    csv: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />,
    sparkles: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L11 15l-4 6-4-6 6-6a1 1 0 011.414 0L13 5M5 21v-4m-2-2h4" />,
    bolt: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />,
    close: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />,
    translate: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m4 13-4-4-4 4M19 18v-2a4 4 0 00-4-4H9M15 3h6" />,
    grid: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />,
    chevronDown: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />,
    feeds: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />,
    platform: {
        TELEGRAM: <path d="M12 22a10 10 0 0 1-10-10A10 10 0 0 1 12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10zm-3.1-7.8l7-2.8-1.4 6.7-6.2-2.3 3.6-3.6z" />,
        FACEBOOK: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
        YOUTUBE: <path d="M21.582 6.186a2 2 0 00-1.76-1.76C18.25 4 12 4 12 4s-6.25 0-7.822.426a2 2 0 00-1.76 1.76C2 7.75 2 12 2 12s0 4.25.42 5.814a2 2 0 001.76 1.76C5.75 20 12 20 12 20s6.25 0 7.822-.426a2 2 0 001.76-1.76C22 16.25 22 12 22 12s0-4.25-.418-5.814zM10 15.5v-7l6 3.5-6 3.5z" />,
        TIKTOK: <path d="M12 22a10 10 0 100-20 10 10 0 000 20zM9.2 12.1a3.2 3.2 0 11-3.2-3.2 3.2 3.2 0 013.2 3.2zm0 0V17a4.9 4.9 0 004.9 4.9V17a2.1 2.1 0 01-2.1-2.1h-2.8z" />,
        INSTAGRAM: <path d="M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 9a3 3 0 110-6 3 3 0 010 6zm4.5-8.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3z" />,
        ODNOKLASSNIKI: <path d="M12 22a10 10 0 100-20 10 10 0 000 20zM12 7a5 5 0 11-5 5h3a2 2 0 100-4H7a5 5 0 015-5z" />
    }
}

export const NAV_LINKS = [
    { name: 'Boshqaruv Paneli', href: '/dashboard', icon: ICONS.dashboard },
    { name: 'Tahlil', href: '/analysis', icon: ICONS.analysis },
    { name: 'Tahdidlar Trendi', href: '/trends', icon: ICONS.trends },
    { name: 'Tarmoq Tahlili', href: '/network', icon: ICONS.network },
    {
      name: 'Ijtimoiy Tarmoqlar',
      icon: ICONS.feeds,
      id: 'social-feeds',
      children: [
        { name: 'Telegram', href: '/telegram', icon: ICONS.platform.TELEGRAM },
        { name: 'Facebook', href: '/facebook', icon: ICONS.platform.FACEBOOK },
        { name: 'YouTube', href: '/youtube', icon: ICONS.platform.YOUTUBE },
        { name: 'TikTok', href: '/tiktok', icon: ICONS.platform.TIKTOK },
        { name: 'Instagram', href: '/instagram', icon: ICONS.platform.INSTAGRAM },
        { name: 'Odnoklassniki', href: '/odnoklassniki', icon: ICONS.platform.ODNOKLASSNIKI },
      ],
    },
    { name: 'Ishlar', href: '/cases', icon: ICONS.cases },
    { name: 'Hisobotlar', href: '/reports', icon: ICONS.reports },
    { name: 'Maʼlumot Manbalari', href: '/sources', icon: ICONS.sources },
    { name: 'Sozlamalar', href: '/settings', icon: ICONS.settings },
];
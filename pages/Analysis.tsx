
import React, { useState, useMemo, useEffect } from 'react';
import { CollectedContent, ThreatLevel, PlatformType, ContentStatus } from '../types';
import ContentCard from '../components/analysis/ContentCard';
import ContentDetailModal from '../components/analysis/ContentDetailModal';
import { useAppContext } from '../context/AppContext';
import ContentCardSkeleton from '../components/analysis/ContentCardSkeleton';
import { ICONS } from '../constants';

const PlatformTabIcon: React.FC<{ platform: PlatformType | 'ALL' }> = ({ platform }) => {
    const iconPath = platform === 'ALL' ? ICONS.grid : ICONS.platform[platform];
    if (!iconPath) return null;
    return (
        <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             {iconPath}
        </svg>
    );
};


const Analysis: React.FC = () => {
    const { content: mockContent } = useAppContext();
    const [selectedContent, setSelectedContent] = useState<CollectedContent | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('');
    const [selectedPlatform, setSelectedPlatform] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); // Simulate loading delay
        return () => clearTimeout(timer);
    }, []);

    const filteredContent = useMemo(() => {
        return mockContent.filter(content => {
            const searchTermMatch = searchTerm === '' || 
                content.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                content.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                content.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
            
            const levelMatch = selectedLevel === '' || content.threatLevel === selectedLevel;
            const platformMatch = selectedPlatform === '' || content.platform === selectedPlatform;
            const statusMatch = selectedStatus === '' || content.status === selectedStatus;
            
            const dateMatch = selectedDate === '' || new Date(content.timestamp).toISOString().slice(0, 10) === selectedDate;

            return searchTermMatch && levelMatch && platformMatch && dateMatch && statusMatch;
        });
    }, [searchTerm, selectedLevel, selectedPlatform, selectedDate, selectedStatus, mockContent]);

    const handleCardClick = (content: CollectedContent) => {
        setSelectedContent(content);
    };
    
    const filterInputClasses = "bg-slate-900/40 border border-glass-edge rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyber-cyan text-text-primary placeholder:text-text-secondary/70";
    
    const platformTabs = [
        { id: '', label: 'Barcha Platformalar', icon: 'ALL' as 'ALL' },
        ...Object.values(PlatformType).map(p => ({ id: p, label: p, icon: p }))
    ];


    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {Array.from({ length: 8 }).map((_, index) => <ContentCardSkeleton key={index} />)}
                </div>
            );
        }

        if (filteredContent.length > 0) {
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredContent.map((content, index) => (
                        <div key={content.id} className="animate-fadeIn" style={{ animationDelay: `${index * 50}ms`, opacity: 0 }}>
                            <ContentCard content={content} onCardClick={handleCardClick} />
                        </div>
                    ))}
                </div>
            );
        }

        return (
             <div className="text-center py-16 bg-slate-900/40 backdrop-blur-lg border border-glass-edge rounded-lg flex flex-col items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-text-secondary mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-text-primary">Hech qanday kontent topilmadi</h3>
                <p className="text-text-secondary text-md mt-2">Sizning qidiruv va filtrlash mezonlaringiz hech qanday kontentga mos kelmadi.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-900/40 backdrop-blur-lg border border-glass-edge rounded-lg p-4 flex flex-wrap items-center gap-4">
                <input 
                    type="text" 
                    placeholder="Kalit so'z, muallif, teg bo'yicha qidirish..." 
                    className={`${filterInputClasses} flex-grow md:flex-grow-0 md:w-1/3`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Kontentni qidirish"
                />
                <select 
                    className={filterInputClasses}
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    aria-label="Tahdid darajasi bo'yicha filtrlash"
                >
                    <option value="">Barcha Tahdid Darajalari</option>
                    {Object.values(ThreatLevel).map(level => <option key={level} value={level}>{level}</option>)}
                </select>
                <select 
                    className={filterInputClasses}
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                     aria-label="Status bo'yicha filtrlash"
                >
                    <option value="">Barcha Statuslar</option>
                    {(['Yangi', 'Koʻrib chiqilmoqda', 'Hal qilingan'] as ContentStatus[]).map(status => <option key={status} value={status}>{status}</option>)}
                </select>
                <input 
                    type="date" 
                    className={filterInputClasses}
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    aria-label="Sana bo'yicha filtrlash"
                />
            </div>

            <div className="border-b border-glass-edge">
                <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Platforms">
                    {platformTabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setSelectedPlatform(tab.id)}
                            className={`${
                                selectedPlatform === tab.id
                                    ? 'border-cyber-cyan text-cyber-cyan-light'
                                    : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-500'
                            } group inline-flex items-center py-3 px-1 border-b-2 font-medium text-sm transition-colors duration-200 capitalize whitespace-nowrap`}
                            aria-current={selectedPlatform === tab.id ? 'page' : undefined}
                        >
                            <PlatformTabIcon platform={tab.icon as PlatformType} />
                            {tab.label.toLowerCase().replace('_', ' ')}
                        </button>
                    ))}
                </nav>
            </div>


            <div className="pt-4">
                {renderContent()}
            </div>


            {selectedContent && (
                <ContentDetailModal 
                    content={selectedContent} 
                    onClose={() => setSelectedContent(null)} 
                />
            )}
        </div>
    );
};

export default Analysis;
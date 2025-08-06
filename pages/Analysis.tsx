import React, { useState, useMemo } from 'react';
import { CollectedContent, ThreatLevel, PlatformType, ContentStatus } from '../types';
import ContentCard from '../components/analysis/ContentCard';
import ContentDetailModal from '../components/analysis/ContentDetailModal';
import { useAppContext } from '../context/AppContext';
import ContentCardSkeleton from '../components/analysis/ContentCardSkeleton';
import { ICONS } from '../constants';

const PlatformTabIcon: React.FC<{ platform: PlatformType | 'ALL' }> = ({ platform }) => {
    const iconPath = platform === 'ALL' ? ICONS.grid : ICONS.platform[platform as PlatformType];
    if (!iconPath) return null;
    return (
        <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             {iconPath}
        </svg>
    );
};

const Analysis: React.FC = () => {
    const { content, isLoading, error } = useAppContext();
    const [selectedContent, setSelectedContent] = useState<CollectedContent | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('');
    const [selectedPlatform, setSelectedPlatform] = useState('');
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');

    const filteredContent = useMemo(() => {
        return content.filter(item => {
            const platformMatch = selectedPlatform === '' || item.platform === selectedPlatform;
            const searchTermMatch = searchTerm === '' || 
                item.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
            const levelMatch = selectedLevel === '' || item.threatLevel === selectedLevel;
            const statusMatch = selectedStatus === '' || item.status === selectedStatus;
            const dateMatch = selectedDate === '' || new Date(item.timestamp).toISOString().slice(0, 10) === selectedDate;

            return platformMatch && searchTermMatch && levelMatch && statusMatch && dateMatch;
        });
    }, [searchTerm, selectedLevel, selectedPlatform, selectedDate, selectedStatus, content]);

    const handleCardClick = (contentItem: CollectedContent) => {
        setSelectedContent(contentItem);
    };
    
    const filterInputClasses = "bg-slate-900/40 border border-glass-edge rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyber-cyan text-text-primary placeholder:text-text-secondary/70";
    
    const platformTabs = [
        { id: '', label: 'Barcha Platformalar', icon: 'ALL' as 'ALL' },
        ...Object.values(PlatformType).map(p => ({ id: p, label: p, icon: p as PlatformType }))
    ];

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {Array.from({ length: 8 }).map((_, index) => <ContentCardSkeleton key={index} />)}
                </div>
            );
        }
        
        if (error) {
            return (
                 <div className="text-center py-16 bg-danger/10 backdrop-blur-lg border border-danger/50 rounded-lg flex flex-col items-center justify-center text-danger">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-xl font-semibold">Xatolik yuz berdi</h3>
                    <p className="text-md mt-2">{error}</p>
                </div>
            );
        }

        if (filteredContent.length > 0) {
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredContent.map((contentItem, index) => (
                        <div key={contentItem.id} className="animate-fadeIn" style={{ animationDelay: `${index * 50}ms`, opacity: 0 }}>
                            <ContentCard content={contentItem} onCardClick={handleCardClick} />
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
                            <PlatformTabIcon platform={tab.icon} />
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
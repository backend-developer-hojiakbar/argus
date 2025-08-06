import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { CollectedContent, ContentStatus, CaseFile, DataSource, User, Report, AutomatedReport, CaseStatus } from '../types';
import { fetchAndProcessContent } from '../services/apiService';
import { mockCases, mockSources, mockUsers, mockReports, mockAutomatedReports } from '../data/mockData';

interface AppContextType {
    content: CollectedContent[];
    isLoading: boolean;
    error: string | null;
    updateContentStatus: (id: string, status: ContentStatus) => void;
    cases: CaseFile[];
    users: User[];
    sources: DataSource[];
    reports: Report[];
    automatedReports: AutomatedReport[];
    addContentToCase: (caseId: string, contentId: string) => void;
    createNewCase: (title: string, contentId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [content, setContent] = useState<CollectedContent[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [cases, setCases] = useState<CaseFile[]>(mockCases);

    useEffect(() => {
        const loadContent = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const fetchedContent = await fetchAndProcessContent();
                setContent(fetchedContent);
            } catch (err: any) {
                setError("Ma'lumotlarni yuklab bo'lmadi. Backend ishlayotganiga va CORS sozlamalari to'g'riligiga ishonch hosil qiling.");
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        loadContent();
    }, []);

    const updateContentStatus = useCallback((id: string, status: ContentStatus) => {
        setContent(prevContent => 
            prevContent.map(item => 
                item.id === id ? { ...item, status } : item
            )
        );
    }, []);
    
    const addContentToCase = useCallback((caseId: string, contentId: string) => {
        setCases(prevCases => prevCases.map(c => {
            if (c.id === caseId && !c.contentIds.includes(contentId)) {
                return { ...c, contentIds: [...c.contentIds, contentId] };
            }
            return c;
        }));
    }, []);

    const createNewCase = useCallback((title: string, contentId: string) => {
        const newCase: CaseFile = {
            id: `case-${Date.now()}`,
            title,
            description: `Yangi ish ${contentId} raqamli kontent uchun yaratildi`,
            status: CaseStatus.OPEN,
            createdAt: new Date().toISOString(),
            assignedTo: 'usr2',
            contentIds: [contentId]
        };
        setCases(prevCases => [...prevCases, newCase]);
    }, []);

    const value = {
        content,
        isLoading,
        error,
        updateContentStatus,
        cases,
        users: mockUsers,
        sources: mockSources,
        reports: mockReports,
        automatedReports: mockAutomatedReports,
        addContentToCase,
        createNewCase,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
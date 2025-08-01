
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { mockContent, mockCases, mockSources, mockUsers, mockReports, mockAutomatedReports } from '../data/mockData';
import { CollectedContent, CaseFile, DataSource, User, Report, AutomatedReport, ContentStatus, CaseStatus } from '../types';

interface AppContextType {
    content: CollectedContent[];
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
    const [content, setContent] = useState<CollectedContent[]>(mockContent);
    const [cases, setCases] = useState<CaseFile[]>(mockCases);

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
            assignedTo: 'usr2', // Default assignee
            contentIds: [contentId]
        };
        setCases(prevCases => [...prevCases, newCase]);
    }, []);

    const value = {
        content,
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
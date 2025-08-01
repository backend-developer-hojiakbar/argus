import React from 'react';
import { CollectedContent, PlatformType } from '../../types';
import Badge from '../ui/Badge';
import { ICONS } from '../../constants';

interface ContentCardProps {
    content: CollectedContent;
    onCardClick: (content: CollectedContent) => void;
}

const PlatformIcon: React.FC<{ platform: PlatformType }> = ({ platform }) => {
    const iconPath = ICONS.platform[platform] || null;
    return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            {iconPath}
        </svg>
    );
};

const ContentCard: React.FC<ContentCardProps> = ({ content, onCardClick }) => {
    return (
        <div 
            className="bg-slate-900/40 backdrop-blur-lg border border-glass-edge rounded-lg shadow-lg shadow-cyan-900/10 flex flex-col cursor-pointer group relative overflow-hidden transition-all duration-300 hover:border-cyber-cyan/50"
            onClick={() => onCardClick(content)}
        >
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyber-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {content.imageUrl && <img src={content.imageUrl} alt="Content visual" className="rounded-t-lg h-40 w-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-300" />}
            
            <div className="p-4 flex flex-col flex-grow relative">
                <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center space-x-2 text-sm text-text-secondary">
                        <PlatformIcon platform={content.platform} />
                        <span>{content.author}</span>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                        <Badge level={content.threatLevel} />
                        <Badge level={content.status} />
                    </div>
                </div>
                <p className="text-sm text-text-primary flex-grow mb-3">
                    {content.content.length > 150 ? `${content.content.substring(0, 150)}...` : content.content}
                </p>
                <div className="text-xs text-text-secondary mt-auto pt-2 border-t border-glass-edge">
                    {new Date(content.timestamp).toLocaleString()}
                </div>
            </div>
        </div>
    );
};

export default ContentCard;
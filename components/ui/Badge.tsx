
import React from 'react';
import { ThreatLevel } from '../../types';

interface BadgeProps {
    level: ThreatLevel | string;
    className?: string;
}

const getThreatColorClasses = (level: ThreatLevel | string): string => {
    switch (level) {
        case ThreatLevel.CRITICAL:
            return 'border-danger/50 text-danger shadow-[0_0_6px_theme(colors.danger-glow)]';
        case ThreatLevel.HIGH:
            return 'border-warning/50 text-warning shadow-[0_0_6px_theme(colors.warning)]';
        case ThreatLevel.MEDIUM:
            return 'border-yellow-500/50 text-yellow-500 shadow-[0_0_6px_theme(colors.yellow.500)]';
        case ThreatLevel.LOW:
            return 'border-cyber-cyan/50 text-cyber-cyan shadow-[0_0_6px_theme(colors.cyber-cyan-glow)]';
        // Data Source Statuses
        case 'FAOL':
            return 'border-success/50 text-success shadow-[0_0_6px_theme(colors.success)]';
        case 'TO\'XTATILGAN':
        case 'FAOL EMAS':
            return 'border-gray-500/50 text-gray-400';
        case 'XATOLIK':
            return 'border-danger/50 text-danger shadow-[0_0_6px_theme(colors.danger-glow)]';
        // Content Statuses
        case 'Yangi':
            return 'border-blue-500/50 text-blue-400 shadow-[0_0_6px_theme(colors.blue.500)]';
        case 'Koʻrib chiqilmoqda':
            return 'border-purple-500/50 text-purple-400 shadow-[0_0_6px_theme(colors.purple.500)]';
        case 'Hal qilingan':
            return 'border-green-500/50 text-green-400 shadow-[0_0_6px_theme(colors.green.500)]';
        // Case Statuses
        case 'Ochiq':
            return 'border-electric-lime/50 text-electric-lime shadow-glow-lime';
        case 'Yopiq':
             return 'border-gray-500/50 text-gray-400';
        default:
            return 'border-gray-600/50 text-gray-300';
    }
};

const Badge: React.FC<BadgeProps> = ({ level, className = '' }) => {
    const colorClasses = getThreatColorClasses(level);
    return (
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full inline-block bg-slate-900/50 border transition-all duration-300 ${colorClasses} ${className}`}>
            {level}
        </span>
    );
};

export default Badge;


import React, { useState } from 'react';
import Card from '../components/ui/Card';
import { CollectedContent, ThreatLevel } from '../types';
import Badge from '../components/ui/Badge';
import { useAppContext } from '../context/AppContext';

const ThreatDot: React.FC<{ item: CollectedContent, onHover: (item: CollectedContent | null) => void }> = ({ item, onHover }) => {
    if (!item.location) return null;

    // Simple scaling for a mock map. These are not geographically accurate projections.
    const x = (item.location.lon + 180) / 360 * 100;
    const y = (-item.location.lat + 90) / 180 * 100;

    const getDotColor = (level: ThreatLevel) => {
        switch (level) {
            case ThreatLevel.CRITICAL: return 'bg-red-500 ring-red-400';
            case ThreatLevel.HIGH: return 'bg-orange-500 ring-orange-400';
            case ThreatLevel.MEDIUM: return 'bg-yellow-500 ring-yellow-400';
            case ThreatLevel.LOW: return 'bg-blue-500 ring-blue-400';
            default: return 'bg-gray-500 ring-gray-400';
        }
    }

    return (
        <div
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: `${x}%`, top: `${y}%` }}
            onMouseEnter={() => onHover(item)}
            onMouseLeave={() => onHover(null)}
        >
             <div className={`relative w-3 h-3 rounded-full ${getDotColor(item.threatLevel)}`}>
              <div className={`absolute inset-0 rounded-full ${getDotColor(item.threatLevel)} animate-ping opacity-75`}></div>
              <div className={`relative rounded-full w-3 h-3 ${getDotColor(item.threatLevel)}`}></div>
            </div>
        </div>
    );
}

const MapTooltip: React.FC<{ item: CollectedContent | null }> = ({ item }) => {
    if (!item) return null;

    // Position tooltip near the dot
    const x = (item.location!.lon + 180) / 360 * 100;
    const y = (-item.location!.lat + 90) / 180 * 100;

    return (
        <div
            className="absolute p-3 bg-slate-900/60 backdrop-blur-md border border-glass-edge rounded-lg shadow-lg w-64 text-sm z-20 animate-fadeIn"
            style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(15px, -50%)' }}
        >
            <h4 className="font-bold text-text-primary mb-1">{item.sourceName}</h4>
            <Badge level={item.threatLevel} />
            <p className="mt-2 text-text-secondary truncate">{item.content}</p>
            <p className="text-xs text-text-secondary mt-1">{item.location?.city}</p>
        </div>
    )
}


const MapPage: React.FC = () => {
    const { content } = useAppContext();
    const [hoveredItem, setHoveredItem] = useState<CollectedContent | null>(null);

    const contentWithLocation = content.filter(c => c.location && c.threatLevel !== ThreatLevel.NONE);

    return (
        <Card title="Geografik Tahdidlar Xaritasi" className="h-[85vh] flex flex-col">
             <p className="text-text-secondary mb-4 -mt-2">Aniqlangan tahdidlarning geografik tarqalishini vizualizatsiya qiling. Tafsilotlar uchun nuqta ustiga buring.</p>
            <div className="flex-grow bg-slate-900/40 rounded-lg relative overflow-hidden border border-glass-edge">
                {/* Mock map background */}
                <img src="https://i.imgur.com/4lIRrGv.jpeg"
                    className="w-full h-full object-cover opacity-30"
                    alt="Dunyo xaritasi foni" />
                
                {contentWithLocation.map(item => (
                    <ThreatDot key={item.id} item={item} onHover={setHoveredItem} />
                ))}

                <MapTooltip item={hoveredItem} />
            </div>
        </Card>
    );
};

export default MapPage;
import React from 'react';

const ContentCardSkeleton: React.FC = () => {
    return (
        <div className="bg-slate-900/40 backdrop-blur-lg border border-glass-edge rounded-lg shadow-md flex flex-col overflow-hidden">
            <div className="relative w-full h-40 bg-slate-800/70 overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-cyber-cyan/10 to-transparent animate-shimmer"></div>
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 bg-slate-700 rounded-full"></div>
                        <div className="w-24 h-4 bg-slate-700 rounded"></div>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                        <div className="w-16 h-4 bg-slate-700 rounded-full"></div>
                        <div className="w-12 h-4 bg-slate-700 rounded-full"></div>
                    </div>
                </div>
                <div className="space-y-2 flex-grow mb-3">
                    <div className="h-4 bg-slate-700 rounded w-full"></div>
                    <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                    <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                </div>
                <div className="mt-auto pt-3 border-t border-glass-edge">
                    <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                </div>
            </div>
        </div>
    );
};

export default ContentCardSkeleton;
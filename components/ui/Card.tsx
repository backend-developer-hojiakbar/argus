import React from 'react';

interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  titleClassName?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className = '', titleClassName = '' }) => {
  return (
    <div className={`bg-slate-900/40 backdrop-blur-lg border border-glass-edge rounded-lg shadow-2xl shadow-cyan-900/10 relative overflow-hidden group transition-all duration-300 hover:border-cyber-cyan/50 ${className}`}>
        <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent group-hover:animate-shimmer z-0"></div>
        <div className="relative z-10">
          {title && (
            <div className={`px-6 py-4 border-b border-glass-edge ${titleClassName}`}>
              <h3 className="text-lg font-semibold text-cyber-cyan-light" style={{textShadow: '0 0 4px currentColor, 0 0 10px currentColor'}}>{title}</h3>
            </div>
          )}
          <div className="p-6">
            {children}
          </div>
        </div>
    </div>
  );
};

export default Card;

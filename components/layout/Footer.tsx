import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-slate-900/40 backdrop-blur-lg text-sm text-text-secondary px-6 py-3 border-t border-glass-edge flex-shrink-0">
      <div className="max-w-screen-xl mx-auto flex flex-wrap justify-between items-center gap-2">
        <p>&copy; 2025 ARGUS Platformasi. Barcha huquqlar himoyalangan.</p>
        <div className="flex items-center space-x-3 text-right">
          <p>
            <span className="font-light">Yaratuvchi:</span>{' '}
            <a href="#" className="font-semibold text-text-primary hover:text-cyber-cyan-light transition-colors">
              CDCGroup
            </a>
          </p>
          <span className="text-gray-600">|</span>
          <p>
            <span className="font-light">Qo'llab-quvvatlash:</span>{' '}
            <a href="#" className="font-semibold text-text-primary hover:text-cyber-cyan-light transition-colors">
              CraDev Company
            </a>
            <span className="text-xs ml-1">(2019-yildan)</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

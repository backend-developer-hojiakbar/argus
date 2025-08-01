
import React from 'react';
import { ICONS } from '../../constants';
import { useAppContext } from '../../context/AppContext';

const Header: React.FC = () => {
    const { users } = useAppContext();
    const currentUser = users.find(u => u.id === 'usr2') || users[0]; // mock current user

    return (
        <header className="h-16 bg-slate-900/20 backdrop-blur-sm flex items-center justify-between px-6 flex-shrink-0">
            <div>
                <h2 className="text-lg font-semibold text-text-primary">Xush kelibsiz, {currentUser.name.split(' ')[0]}</h2>
                <p className="text-sm text-text-secondary">Axborot maydonidagi so'nggi ma'lumotlar bilan tanishing.</p>
            </div>
            <div className="flex items-center space-x-6">
                <button className="relative text-text-secondary hover:text-cyber-cyan transition-colors duration-300">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        {ICONS.bell}
                    </svg>
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-danger rounded-full border-2 border-void-bg animate-pulse"></span>
                </button>
                <div className="flex items-center">
                    <img className="h-10 w-10 rounded-full object-cover border-2 border-glass-edge" src={`https://i.pravatar.cc/100?u=${currentUser.id}`} alt="User Avatar" />
                    <div className="ml-3">
                        <p className="text-sm font-medium text-text-primary">{currentUser.name}</p>
                        <p className="text-xs text-text-secondary">{currentUser.email}</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
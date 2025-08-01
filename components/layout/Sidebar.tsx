
import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS, ICONS } from '../../constants';

const Sidebar: React.FC = () => {
    const location = useLocation();
    const [openMenu, setOpenMenu] = useState<string | null>('social-feeds');

    const toggleMenu = (id: string) => {
        setOpenMenu(openMenu === id ? null : id);
    };

    const linkClasses = `flex items-center px-4 py-2.5 text-sm font-medium rounded-md transition-all duration-300 group relative`;
    const activeLinkClass = 'bg-cyber-cyan/20 text-cyber-cyan-light shadow-glow-cyan';
    const inactiveLinkClass = 'text-text-secondary hover:text-text-primary hover:bg-sky-900/40';

    return (
        <aside className="w-64 flex-shrink-0 bg-slate-900/40 backdrop-blur-lg border-r border-glass-edge flex flex-col">
            <div className="h-16 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyber-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <h1 className="text-xl font-bold ml-2 text-cyber-cyan-light animate-flicker" style={{textShadow: '0 0 8px #06b6d4'}}>ARGUS</h1>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
                {NAV_LINKS.map((link) => (
                    link.children ? (
                        <div key={link.id}>
                            <button onClick={() => toggleMenu(link.id!)} className={`${linkClasses} w-full ${inactiveLinkClass} justify-between`}>
                                <div className="flex items-center">
                                    <svg className="h-6 w-6 mr-3 text-text-secondary group-hover:text-text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">{link.icon}</svg>
                                    <span>{link.name}</span>
                                </div>
                                <svg className={`h-5 w-5 transition-transform duration-300 ${openMenu === link.id ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS.chevronDown}</svg>
                            </button>
                            <div className={`pl-6 space-y-1 transition-all duration-300 overflow-hidden ${openMenu === link.id ? 'max-h-96 py-1' : 'max-h-0'}`}>
                                {link.children.map(child => (
                                    <NavLink key={child.name} to={child.href!} className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                                         <svg className={`h-6 w-6 mr-3 transition-colors duration-300 ${location.pathname === child.href ? 'text-cyber-cyan-light' : 'text-text-secondary group-hover:text-text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">{child.icon}</svg>
                                        <span>{child.name}</span>
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <NavLink key={link.name} to={link.href!} className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClass : inactiveLinkClass}`}>
                            <div className={`absolute left-0 top-0 h-full w-1 rounded-r-full bg-cyber-cyan transition-all duration-300 shadow-[0_0_10px_theme(colors.cyber-cyan)] ${location.pathname === link.href ? 'scale-y-100' : 'scale-y-0'} group-hover:scale-y-50`}></div>
                            <svg className={`h-6 w-6 mr-3 transition-colors duration-300 ${location.pathname === link.href ? 'text-cyber-cyan' : 'text-text-secondary group-hover:text-text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">{link.icon}</svg>
                            <span className={location.pathname === link.href ? 'font-semibold' : 'font-medium'}>{link.name}</span>
                        </NavLink>
                    )
                ))}
            </nav>
            <div className="px-3 py-4">
                <a href="#" className={`${linkClasses} ${inactiveLinkClass} mt-2`}>
                    <svg className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS.logout}</svg>
                    Chiqish
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;
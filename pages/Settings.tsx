
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAppContext } from '../context/AppContext';

const Settings: React.FC = () => {
    const { users } = useAppContext();
    const [activeTab, setActiveTab] = useState('users');

    const filterInputClasses = "bg-slate-900/40 border border-glass-edge rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-cyber-cyan text-text-primary placeholder:text-text-secondary/70";
    const tabButtonBase = "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200";
    const activeTabClasses = "border-cyber-cyan text-cyber-cyan";
    const inactiveTabClasses = "border-transparent text-text-secondary hover:text-text-primary hover:border-gray-500";


    const renderUserManagement = () => (
        <Card title="Foydalanuvchilarni Boshqarish">
            <div className="flex justify-end mb-4">
                <Button variant="primary">Yangi Foydalanuvchi Qoʻshish</Button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-text-secondary">
                    <thead className="text-xs text-cyber-cyan-light uppercase bg-transparent">
                        <tr>
                            <th scope="col" className="p-4">Ism</th>
                            <th scope="col" className="p-4">Email</th>
                            <th scope="col" className="p-4">Rol</th>
                            <th scope="col" className="p-4">Oxirgi Kirish</th>
                            <th scope="col" className="p-4 text-center">Harakatlar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                             <tr key={user.id} className="border-t border-glass-edge hover:bg-slate-800/50 transition-colors duration-200">
                                <td className="p-4 font-medium text-text-primary">{user.name}</td>
                                <td className="p-4">{user.email}</td>
                                <td className="p-4">{user.role}</td>
                                <td className="p-4">{user.lastLogin}</td>
                                <td className="p-4 text-center space-x-4">
                                    <button className="font-medium text-cyber-cyan hover:underline">Tahrirlash</button>
                                    <button className="font-medium text-danger hover:underline">Oʻchirish</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );

    const renderSecuritySettings = () => (
        <Card title="Xavfsizlik Sozlamalari">
            <div className="space-y-6 max-w-2xl">
                <div>
                    <h4 className="text-lg font-semibold text-text-primary">Parol Siyosati</h4>
                    <p className="text-sm text-text-secondary">Barcha foydalanuvchilar uchun kuchli parollarni majburiy qilish.</p>
                    <div className="mt-2 flex items-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" value="" className="sr-only peer" defaultChecked/>
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyber-cyan"></div>
                          <span className="ml-3 text-sm font-medium text-text-primary">Kuchli Parol Siyosatini Yoqish</span>
                        </label>
                    </div>
                </div>
                 <div>
                    <h4 className="text-lg font-semibold text-text-primary">Ikki Faktorli Autentifikatsiya (2FA)</h4>
                    <p className="text-sm text-text-secondary">Xavfsizlikni oshirish uchun barcha foydalanuvchilardan 2FA ni sozlashni talab qilish.</p>
                     <div className="mt-2 flex items-center">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" value="" className="sr-only peer" defaultChecked/>
                          <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyber-cyan"></div>
                          <span className="ml-3 text-sm font-medium text-text-primary">Barcha foydalanuvchilar uchun 2FA ni majburiy qilish</span>
                        </label>
                    </div>
                </div>
            </div>
        </Card>
    );
    
    const renderIntegrations = () => (
        <Card title="Integratsiyalar">
            <p className="text-text-secondary mb-6">Ish jarayonini optimallashtirish uchun ARGUS ni tashqi xizmatlarga ulang.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {/* Slack */}
                <div className="bg-slate-900/40 border border-glass-edge p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <img src="https://a.slack-edge.com/80588/marketing/img/meta/slack_hash_256.png" alt="Slack Logo" className="h-10 w-10 rounded-md" />
                        <div>
                            <h4 className="font-bold text-text-primary">Slack</h4>
                            <p className="text-xs text-text-secondary">Kanallarga ogohlantirishlar yuborish.</p>
                        </div>
                    </div>
                    <Button variant="secondary">Ulanish</Button>
                </div>
                {/* Telegram */}
                 <div className="bg-slate-900/40 border border-glass-edge p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                       <svg className="h-10 w-10 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22a10 10 0 0 1-10-10A10 10 0 0 1 12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10zm-3.1-7.8l7-2.8-1.4 6.7-6.2-2.3 3.6-3.6z" /></svg>
                        <div>
                            <h4 className="font-bold text-text-primary">Telegram</h4>
                            <p className="text-xs text-text-secondary">Guruhlarga ogohlantirishlar yuborish.</p>
                        </div>
                    </div>
                    <Button variant="secondary" disabled>Ulangan</Button>
                </div>
            </div>
        </Card>
    );
    
    const renderNotifications = () => (
         <Card title="Bildirishnoma Qoidalari">
            <p className="text-text-secondary mb-6">Muayyan hodisalar haqida xabardor bo'lish uchun qoidalar yarating.</p>
            <div className="flex justify-end mb-4">
                <Button variant="primary">Yangi Qoida Yaratish</Button>
            </div>
            <div className="bg-slate-900/40 border border-glass-edge p-4 rounded-lg space-y-2">
                <p className="text-text-primary">AGAR <span className="font-mono bg-void-bg px-2 py-1 rounded">Tahdid Darajasi</span> <span className="font-mono bg-void-bg px-2 py-1 rounded">Jiddiy</span> bo'lsa VA <span className="font-mono bg-void-bg px-2 py-1 rounded">Tahdid Kategoriyasi</span> <span className="font-mono bg-void-bg px-2 py-1 rounded">Terrorizm</span> bo'lsa</p>
                <p className="text-text-primary">UNDA <span className="font-mono bg-void-bg px-2 py-1 rounded">security.team@argus.gov</span> manziliga <span className="font-mono bg-void-bg px-2 py-1 rounded">Email</span> yuborilsin</p>
            </div>
        </Card>
    );

    const renderApiSettings = () => {
        const apiKeyExists = !!process.env.API_KEY;
        return (
            <Card title="API Sozlamalari">
                 <div className="space-y-6 max-w-2xl">
                     <div>
                        <h4 className="text-lg font-semibold text-text-primary">Gemini API Kaliti</h4>
                        <p className="text-sm text-text-secondary">API kaliti `process.env.API_KEY` muhit o'zgaruvchisi orqali sozlanadi va UI orqali boshqarilmaydi.</p>
                         <div className={`mt-2 font-mono text-sm bg-slate-900/40 p-3 rounded-md flex items-center gap-3 border ${apiKeyExists ? 'border-success/30 text-success' : 'border-danger/30 text-danger'}`}>
                            <span className={`w-3 h-3 rounded-full ${apiKeyExists ? 'bg-success' : 'bg-danger'}`}></span>
                            {apiKeyExists ? 'API Kaliti Muvaffaqiyatli Yuklandi.' : 'API Kaliti Topilmadi.'}
                        </div>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-glass-edge">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button onClick={() => setActiveTab('users')} className={`${tabButtonBase} ${activeTab === 'users' ? activeTabClasses : inactiveTabClasses}`}>
                        Foydalanuvchilarni Boshqarish
                    </button>
                    <button onClick={() => setActiveTab('security')} className={`${tabButtonBase} ${activeTab === 'security' ? activeTabClasses : inactiveTabClasses}`}>
                        Xavfsizlik
                    </button>
                     <button onClick={() => setActiveTab('integrations')} className={`${tabButtonBase} ${activeTab === 'integrations' ? activeTabClasses : inactiveTabClasses}`}>
                        Integratsiyalar
                    </button>
                     <button onClick={() => setActiveTab('notifications')} className={`${tabButtonBase} ${activeTab === 'notifications' ? activeTabClasses : inactiveTabClasses}`}>
                        Bildirishnomalar
                    </button>
                     <button onClick={() => setActiveTab('api')} className={`${tabButtonBase} ${activeTab === 'api' ? activeTabClasses : inactiveTabClasses}`}>
                        API
                    </button>
                </nav>
            </div>

            <div className="animate-fadeIn">
                {activeTab === 'users' && renderUserManagement()}
                {activeTab === 'security' && renderSecuritySettings()}
                {activeTab === 'integrations' && renderIntegrations()}
                {activeTab === 'notifications' && renderNotifications()}
                {activeTab === 'api' && renderApiSettings()}
            </div>
        </div>
    );
};

export default Settings;

import React, { useState } from 'react';
import { CollectedContent, CaseFile } from '../../types';
import { useAppContext } from '../../context/AppContext';
import { ICONS } from '../../constants';

interface AddToCaseModalProps {
    content: CollectedContent;
    onClose: () => void;
}

const AddToCaseModal: React.FC<AddToCaseModalProps> = ({ content, onClose }) => {
    const { cases, addContentToCase, createNewCase } = useAppContext();
    const [selectedCase, setSelectedCase] = useState<string>(cases.length > 0 ? cases[0].id : 'new');
    const [newCaseTitle, setNewCaseTitle] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const futuristicButtonClasses = "font-bold py-2 px-4 rounded border border-transparent transition-all duration-300 disabled:opacity-50";
    const primaryButtonClasses = `bg-cyber-cyan text-black hover:bg-cyber-cyan-light hover:shadow-lg hover:shadow-cyber-cyan/30 ${futuristicButtonClasses}`;
    const secondaryButtonClasses = `bg-slate-700/50 border-slate-600 hover:bg-slate-700 text-text-primary ${futuristicButtonClasses}`;
    
    const handleSubmit = () => {
        setIsSubmitting(true);
        if (selectedCase === 'new') {
            if (newCaseTitle.trim()) {
                createNewCase(newCaseTitle.trim(), content.id);
            } else {
                alert("Iltimos, yangi ish uchun sarlavha kiriting.");
                setIsSubmitting(false);
                return;
            }
        } else {
            addContentToCase(selectedCase, content.id);
        }
        
        setTimeout(() => {
            setIsSubmitting(false);
            onClose();
        }, 500);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 animate-fadeIn" onClick={onClose}>
            <div 
                className="bg-slate-900/60 backdrop-blur-xl border border-glass-edge rounded-lg shadow-2xl shadow-cyber-cyan/20 w-full max-w-md"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center p-4 border-b border-glass-edge">
                    <h2 className="text-lg font-bold text-cyber-cyan-light" style={{textShadow: '0 0 3px #06b6d4'}}>Ish Fayliga Qo'shish</h2>
                    <button onClick={onClose} className="text-text-secondary hover:text-text-primary" aria-label="Yopish">
                         <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS.close}</svg>
                    </button>
                </header>
                <main className="p-6 space-y-4">
                    <div>
                        <label htmlFor="case-select" className="block text-sm font-medium text-text-secondary mb-1">Harakatni Tanlang</label>
                        <select
                            id="case-select"
                            className="bg-slate-800/70 border border-glass-edge rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-cyber-cyan text-text-primary"
                            value={selectedCase}
                            onChange={e => setSelectedCase(e.target.value)}
                        >
                            <optgroup label="Mavjud Ishlar">
                                {cases.map(c => (
                                    <option key={c.id} value={c.id}>{c.title}</option>
                                ))}
                            </optgroup>
                            <option value="new">-- Yangi Ish Yaratish --</option>
                        </select>
                    </div>
                    {selectedCase === 'new' && (
                        <div className="animate-fadeIn">
                            <label htmlFor="new-case-title" className="block text-sm font-medium text-text-secondary mb-1">Yangi Ish Sarlavhasi</label>
                            <input
                                id="new-case-title"
                                type="text"
                                value={newCaseTitle}
                                onChange={e => setNewCaseTitle(e.target.value)}
                                placeholder="Masalan, X guruhi bo'yicha tergov"
                                className="bg-slate-800/70 border border-glass-edge rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-cyber-cyan text-text-primary"
                            />
                        </div>
                    )}
                </main>
                <footer className="flex justify-end p-4 bg-slate-900/50 rounded-b-lg space-x-3">
                    <button 
                        onClick={onClose}
                        className={secondaryButtonClasses}
                    >
                        Bekor qilish
                    </button>
                    <button 
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className={`${primaryButtonClasses} disabled:cursor-wait`}
                    >
                        {isSubmitting ? 'Qo\'shilmoqda...' : 'Ishga Qo\'shish'}
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default AddToCaseModal;
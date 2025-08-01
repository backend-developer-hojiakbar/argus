
import React from 'react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { useAppContext } from '../context/AppContext';

const CasesPage: React.FC = () => {
    const { cases, users } = useAppContext();

    const getUserName = (userId: string) => {
        return users.find(u => u.id === userId)?.name || 'Tayinlanmagan';
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-text-primary" style={{textShadow: '0 0 8px rgba(6, 182, 212, 0.5)'}}>Ishlarni Boshqarish</h1>
                <Button variant="primary">Yangi Ish Yaratish</Button>
            </div>
            <Card>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-text-secondary">
                        <thead className="text-xs text-cyber-cyan-light uppercase bg-transparent">
                            <tr>
                                <th scope="col" className="p-4">Ish Sarlavhasi</th>
                                <th scope="col" className="p-4">Holati</th>
                                <th scope="col" className="p-4">Elementlar</th>
                                <th scope="col" className="p-4">Mas'ul Shaxs</th>
                                <th scope="col" className="p-4">Yaratilgan</th>
                                <th scope="col" className="p-4 text-center">Harakatlar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cases.map(caseFile => (
                                <tr key={caseFile.id} className="border-t border-glass-edge hover:bg-slate-800/50 transition-colors duration-200">
                                    <td className="p-4">
                                        <div className="font-bold text-text-primary">{caseFile.title}</div>
                                        <div className="text-xs text-text-secondary truncate max-w-md">{caseFile.description}</div>
                                    </td>
                                    <td className="p-4">
                                        <Badge level={caseFile.status} />
                                    </td>
                                    <td className="p-4 text-center font-bold text-text-primary">
                                        {caseFile.contentIds.length}
                                    </td>
                                    <td className="p-4">{getUserName(caseFile.assignedTo)}</td>
                                    <td className="p-4">{new Date(caseFile.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 text-center space-x-4">
                                        <button className="font-medium text-cyber-cyan hover:text-cyber-cyan-light hover:underline">Ko'rish</button>
                                        <button className="font-medium text-danger hover:underline">Oʻchirish</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default CasesPage;
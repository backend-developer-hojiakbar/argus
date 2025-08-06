import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import { fetchRawReports } from '../services/apiService';
import { BackendReport } from '../types';
import Spinner from '../components/ui/Spinner';
import Badge from '../components/ui/Badge';

const Reports: React.FC = () => {
    const [reports, setReports] = useState<BackendReport[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadReports = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const data = await fetchRawReports();
                setReports(data);
            } catch (err) {
                setError("Hisobotlarni yuklashda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko'ring.");
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        loadReports();
    }, []);

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center h-64">
                    <Spinner />
                </div>
            );
        }

        if (error) {
            return (
                <div className="text-center py-10 text-danger bg-danger/10 rounded-lg">
                    <h3 className="text-xl font-semibold">{error}</h3>
                    <p>Backend ishga tushirilganiga va CORS sozlamalari to'g'riligiga ishonch hosil qiling.</p>
                </div>
            );
        }

        if (reports.length === 0) {
            return (
                <div className="text-center py-10">
                    <h3 className="text-xl font-semibold">Hisobotlar topilmadi.</h3>
                    <p>Ma'lumotlar bazasi bo'sh bo'lishi mumkin.</p>
                </div>
            );
        }

        return (
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-text-secondary">
                    <thead className="text-xs text-cyber-cyan-light uppercase bg-transparent">
                        <tr>
                            <th scope="col" className="p-4">Chat Nomi</th>
                            <th scope="col" className="p-4">Yuboruvchi</th>
                            <th scope="col" className="p-4">Xabar Matni</th>
                            <th scope="col" className="p-4">Kalit So'zlar</th>
                            <th scope="col" className="p-4">Sana</th>
                            <th scope="col" className="p-4">Link</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reports.map(report => (
                            <tr key={report.id} className="border-t border-glass-edge hover:bg-slate-800/50 transition-colors duration-200">
                                <td className="p-4 font-medium text-text-primary">{report.chat_title}</td>
                                <td className="p-4">{report.sender_name}</td>
                                <td className="p-4 text-text-primary truncate max-w-md">{report.message_text}</td>
                                <td className="p-4">
                                    <div className="flex flex-wrap gap-1">
                                        {report.matched_keywords.map((kw, index) => (
                                            <Badge key={index} level="Oʻrtacha">{kw}</Badge>
                                        ))}
                                    </div>
                                </td>
                                <td className="p-4 whitespace-nowrap">{new Date(report.created_at).toLocaleString()}</td>
                                <td className="p-4">
                                    <a href={report.message_link} target="_blank" rel="noopener noreferrer" className="text-cyber-cyan hover:underline">
                                        Ko'rish
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <h1 className="text-3xl font-bold text-text-primary" style={{textShadow: '0 0 8px rgba(6, 182, 212, 0.5)'}}>
                Barcha Hisobotlar (API'dan)
            </h1>
            <Card>
                {renderContent()}
            </Card>
        </div>
    );
};

export default Reports;
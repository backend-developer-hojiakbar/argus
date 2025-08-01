
import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { ICONS } from '../constants';
import { useAppContext } from '../context/AppContext';

const Reports: React.FC = () => {
    const { reports, automatedReports } = useAppContext();
    const [reportTitle, setReportTitle] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const filterInputClasses = "bg-slate-900/40 border border-glass-edge rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-cyber-cyan text-text-primary placeholder:text-text-secondary/70";

    const handleGenerateReport = (e: React.FormEvent) => {
        e.preventDefault();
        if(!reportTitle || !startDate || !endDate) {
            alert('Hisobot yaratish uchun barcha maydonlarni to‘ldiring.');
            return;
        }
        alert(`"${reportTitle}" hisoboti ${startDate} dan ${endDate} gacha yaratilmoqda.`);
        // Reset form
        setReportTitle('');
        setStartDate('');
        setEndDate('');
    }

    return (
        <div className="space-y-6 animate-fadeIn">
            <Card title="Yangi Hisobot Yaratish">
                <form onSubmit={handleGenerateReport} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                    <div className="space-y-1">
                        <label htmlFor="report-title" className="text-sm font-medium text-text-secondary">Hisobot Sarlavhasi</label>
                        <input id="report-title" type="text" placeholder="Masalan, Haftalik Dezinformatsiya Xulosasi" className={filterInputClasses} value={reportTitle} onChange={e => setReportTitle(e.target.value)} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label htmlFor="start-date" className="text-sm font-medium text-text-secondary">Boshlanish Sanasi</label>
                            <input id="start-date" type="date" className={filterInputClasses} value={startDate} onChange={e => setStartDate(e.target.value)} />
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="end-date" className="text-sm font-medium text-text-secondary">Tugash Sanasi</label>
                            <input id="end-date" type="date" className={filterInputClasses} value={endDate} onChange={e => setEndDate(e.target.value)} />
                        </div>
                    </div>
                    <Button type="submit" variant="primary" className="w-full md:w-auto">Hisobot Yaratish</Button>
                </form>
            </Card>

            <Card title="Yaratilgan Hisobotlar">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-text-secondary">
                        <thead className="text-xs text-cyber-cyan-light uppercase bg-transparent">
                            <tr>
                                <th scope="col" className="p-4">Sarlavha</th>
                                <th scope="col" className="p-4">Kim tomonidan yaratilgan</th>
                                <th scope="col" className="p-4">Sana</th>
                                <th scope="col" className="p-4 text-center">Yuklab olish</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.map(report => (
                                <tr key={report.id} className="border-t border-glass-edge hover:bg-slate-800/50 transition-colors duration-200">
                                    <td className="p-4 font-medium text-text-primary">{report.title}</td>
                                    <td className="p-4">{report.createdBy}</td>
                                    <td className="p-4">{new Date(report.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 text-center">
                                        <button className="text-cyber-cyan hover:text-cyber-cyan-light p-1 transition-colors duration-200">
                                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                {report.format === 'PDF' ? ICONS.pdf : ICONS.csv}
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

             <Card title="Avtomatlashtirilgan Hisobotlar">
                 <div className="flex justify-end mb-4">
                     <Button variant="primary">Jadval Yaratish</Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-text-secondary">
                        <thead className="text-xs text-cyber-cyan-light uppercase bg-transparent">
                            <tr>
                                <th scope="col" className="p-4">Nomi</th>
                                <th scope="col" className="p-4">Davriyligi</th>
                                <th scope="col" className="p-4">Qabul qiluvchilar</th>
                                <th scope="col" className="p-4">Keyingi Bajarilish</th>
                                <th scope="col" className="p-4">Holati</th>
                                <th scope="col" className="p-4 text-center">Harakatlar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {automatedReports.map(report => (
                                <tr key={report.id} className="border-t border-glass-edge hover:bg-slate-800/50 transition-colors duration-200">
                                    <td className="p-4 font-medium text-text-primary">{report.name}</td>
                                    <td className="p-4">{report.frequency}</td>
                                    <td className="p-4 truncate max-w-xs">{report.recipients.join(', ')}</td>
                                    <td className="p-4">{report.nextRun}</td>
                                    <td className="p-4"><Badge level={report.status} /></td>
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
        </div>
    );
};

export default Reports;
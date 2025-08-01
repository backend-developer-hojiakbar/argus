
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line } from 'recharts';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { ThreatLevel } from '../types';
import { useAppContext } from '../context/AppContext';
import { generateDashboardSummary } from '../services/geminiService';
import Spinner from '../components/ui/Spinner';
import { ICONS } from '../constants';

const AnimatedCounter: React.FC<{value: number}> = ({ value }) => {
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
        let start = 0;
        const end = value;
        if (start === end) {
            setCount(end);
            return;
        };

        const duration = 1500;
        let startTimestamp: number | null = null;
        
        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentCount = Math.floor(progress * (end - start) + start);
            setCount(currentCount);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        
        window.requestAnimationFrame(step);
    }, [value]);

    return <span>{count.toLocaleString()}</span>;
};

const Dashboard: React.FC = () => {
    const { content: mockContent, sources: mockSources } = useAppContext();
    const [dashboardSummary, setDashboardSummary] = React.useState('');
    const [isSummaryLoading, setIsSummaryLoading] = React.useState(true);

    const stats = {
        totalThreats: mockContent.filter(c => c.threatLevel !== ThreatLevel.NONE).length,
        criticalThreats: mockContent.filter(c => c.threatLevel === ThreatLevel.CRITICAL).length,
        newToday: mockContent.filter(c => new Date(c.timestamp).toDateString() === new Date().toDateString()).length,
        activeSources: mockSources.filter(s => s.status === 'FAOL').length,
    };

    React.useEffect(() => {
        const fetchSummary = async () => {
            setIsSummaryLoading(true);
            const criticalContent = mockContent
                .filter(c => c.threatLevel === ThreatLevel.CRITICAL || c.threatLevel === ThreatLevel.HIGH)
                .slice(0, 5) // Use top 5 critical alerts for brevity
                .map(c => `- "${c.content}" from ${c.sourceName}`).join('\n');
            
            if(criticalContent) {
                const summary = await generateDashboardSummary(criticalContent);
                setDashboardSummary(summary);
            } else {
                setDashboardSummary("So'nggi 24 soat ichida jiddiy tahdidlar aniqlanmadi. Vaziyat barqaror.");
            }
            setIsSummaryLoading(false);
        };
        fetchSummary();
    }, [mockContent]);

    const threatTypeData = React.useMemo(() => {
        const counts = mockContent
            .filter(c => c.threatLevel !== ThreatLevel.NONE)
            .reduce((acc, content) => {
                const category = content.threatCategory || 'Kategoriyasiz';
                acc[category] = (acc[category] || 0) + 1;
                return acc;
            }, {} as Record<string, number>);

        return Object.entries(counts)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [mockContent]);

    const COLORS = ['#f43f5e', '#f97316', '#eab308', '#06b6d4', '#10b981', '#d946ef', '#64748b'];
    
    const threatsOverTimeData = React.useMemo(() => {
       const dataByDate = mockContent
         .filter(c => c.threatLevel !== ThreatLevel.NONE)
         .reduce((acc, content) => {
           const date = new Date(content.timestamp).toLocaleDateString();
           if (!acc[date]) {
             acc[date] = { date, Jiddiy: 0, Yuqori: 0, "Oʻrtacha": 0, Past: 0 };
           }
           if (content.threatLevel !== ThreatLevel.NONE) {
              acc[date][content.threatLevel]++;
           }
           return acc;
         }, {} as Record<string, any>);
         
       return Object.values(dataByDate).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [mockContent]);

    const recentAlerts = mockContent
        .filter(c => c.threatLevel === ThreatLevel.CRITICAL || c.threatLevel === ThreatLevel.HIGH)
        .sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, 5);
        
    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
            <div className="bg-slate-900/60 backdrop-blur-md p-3 border border-glass-edge rounded-lg text-sm shadow-lg">
                <p className="label text-text-primary font-bold mb-1">{`${label}`}</p>
                {payload.map((pld: any) => (
                    <p key={pld.dataKey} style={{ color: pld.color || pld.fill }}>{`${pld.name}: ${pld.value}`}</p>
                ))}
            </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <Card title="Kunlik Razvedka Xulosasi">
                {isSummaryLoading ? (
                    <div className="flex items-center space-x-3 text-text-secondary">
                        <Spinner size="sm" /> 
                        <span>AI tahlilchisi xulosani tayyorlamoqda...</span>
                    </div>
                ) : (
                    <p className="text-text-primary text-base italic flex items-start">
                        <svg className="w-6 h-6 inline-block mr-3 text-cyber-cyan-light flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">{ICONS.sparkles}</svg>
                        <span>{dashboardSummary}</span>
                    </p>
                )}
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card><h4 className="text-text-secondary">Jami Tahdidlar</h4><p className="text-4xl font-bold text-text-primary"><AnimatedCounter value={stats.totalThreats} /></p></Card>
                <Card><h4 className="text-text-secondary">Jiddiy Tahdidlar</h4><p className="text-4xl font-bold text-danger" style={{textShadow: '0 0 12px #f43f5e'}}><AnimatedCounter value={stats.criticalThreats} /></p></Card>
                <Card><h4 className="text-text-secondary">Bugun Qo'shilganlar</h4><p className="text-4xl font-bold text-text-primary"><AnimatedCounter value={stats.newToday} /></p></Card>
                <Card><h4 className="text-text-secondary">Faol Manbalar</h4><p className="text-4xl font-bold text-text-primary"><AnimatedCounter value={stats.activeSources} /></p></Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card title="Tahdidlar Turlari boʻyicha" className="lg:col-span-1">
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={threatTypeData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" nameKey="name" >
                                {threatTypeData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} style={{filter: `drop-shadow(0 0 5px ${COLORS[index % COLORS.length]})`}} />)}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend wrapperStyle={{fontSize: "12px", color: "#e0f2fe"}}/>
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
                 <Card title="Vaqt o'tishi bilan tahdidlar" className="lg:col-span-2">
                    <ResponsiveContainer width="100%" height={300}>
                         <LineChart data={threatsOverTimeData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                            <defs>
                                <filter id="glow-red" x="-50%" y="-50%" width="200%" height="200%">
                                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                                    <feMerge>
                                        <feMergeNode in="coloredBlur"/>
                                        <feMergeNode in="SourceGraphic"/>
                                    </feMerge>
                                </filter>
                                 <filter id="glow-orange" x="-50%" y="-50%" width="200%" height="200%">
                                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                                    <feMerge>
                                        <feMergeNode in="coloredBlur"/>
                                        <feMergeNode in="SourceGraphic"/>
                                    </feMerge>
                                </filter>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(125, 211, 252, 0.2)" />
                            <XAxis dataKey="date" stroke="#7dd3fc" fontSize={12} />
                            <YAxis stroke="#7dd3fc" />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend wrapperStyle={{color: "#e0f2fe"}} />
                            <Line type="monotone" dataKey={ThreatLevel.CRITICAL} stroke="#f43f5e" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} style={{ filter: 'url(#glow-red)' }} />
                            <Line type="monotone" dataKey={ThreatLevel.HIGH} stroke="#f97316" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}} style={{ filter: 'url(#glow-orange)' }}/>
                            <Line type="monotone" dataKey={ThreatLevel.MEDIUM} stroke="#eab308" strokeWidth={2} dot={{r: 4}} activeDot={{r: 6}}/>
                         </LineChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            
            <Card title="Soʻnggi Jiddiy va Yuqori Darajadagi Ogohlantirishlar">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-text-secondary">
                        <thead className="text-xs text-cyber-cyan-light uppercase bg-transparent">
                            <tr>
                                <th scope="col" className="p-4">Manba</th>
                                <th scope="col" className="p-4">Kontentdan parcha</th>
                                <th scope="col" className="p-4">Tahdid Darajasi</th>
                                <th scope="col" className="p-4">Vaqt Belgisi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentAlerts.map(alert => (
                                <tr key={alert.id} className="border-t border-glass-edge hover:bg-slate-800/50 transition-colors duration-200">
                                    <td className="p-4 font-medium text-text-primary whitespace-nowrap">{alert.sourceName}</td>
                                    <td className="p-4 truncate max-w-md">{alert.content}</td>
                                    <td className="p-4"><Badge level={alert.threatLevel} /></td>
                                    <td className="p-4">{new Date(alert.timestamp).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default Dashboard;

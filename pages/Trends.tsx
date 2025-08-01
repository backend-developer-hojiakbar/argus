
import React, { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import Card from '../components/ui/Card';
import { ThreatLevel } from '../types';
import { useAppContext } from '../context/AppContext';

const TrendsPage: React.FC = () => {
    const { content: mockContent } = useAppContext();

    const threatsByDate = useMemo(() => {
        const data = mockContent.reduce((acc, item) => {
            const date = new Date(item.timestamp).toISOString().split('T')[0];
            if (!acc[date]) {
                acc[date] = { date, total: 0 };
            }
            if (item.threatLevel !== ThreatLevel.NONE) {
                acc[date].total++;
                acc[date][item.threatCategory] = (acc[date][item.threatCategory] || 0) + 1;
            }
            return acc;
        }, {} as Record<string, any>);

        return Object.values(data).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [mockContent]);
    
    const categories = useMemo(() => {
        const allCategories = new Set<string>();
        mockContent.forEach(item => {
            if (item.threatLevel !== ThreatLevel.NONE) {
                allCategories.add(item.threatCategory);
            }
        });
        return Array.from(allCategories);
    }, [mockContent]);

    const threatLevelDistribution = useMemo(() => {
        const counts = mockContent.reduce((acc, item) => {
            if (item.threatLevel !== ThreatLevel.NONE) {
                 acc[item.threatLevel] = (acc[item.threatLevel] || 0) + 1;
            }
            return acc;
        }, {} as Record<string, number>);
        
        return Object.entries(counts).map(([name, value]) => ({name, value}));
    }, [mockContent]);


    const COLORS = {
        [ThreatLevel.CRITICAL]: '#e53e3e',
        [ThreatLevel.HIGH]: '#dd6b20',
        [ThreatLevel.MEDIUM]: '#d69e2e',
        [ThreatLevel.LOW]: '#3182ce',
    };
    
    const CATEGORY_COLORS = ['#3182ce', '#38a169', '#805ad5', '#dd6b20', '#e53e3e', '#718096', '#d69e2e'];
    
    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
            <div className="bg-slate-900/60 backdrop-blur-md p-3 border border-glass-edge rounded-md text-sm">
                <p className="label text-text-primary font-bold">{`${label}`}</p>
                {payload.map((pld: any) => (
                    <p key={pld.dataKey} style={{ color: pld.fill }}>{`${pld.name}: ${pld.value}`}</p>
                ))}
            </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <Card title="Vaqt o'tishi bilan tahdidlar kategoriyalari">
                 <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={threatsByDate} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(125, 211, 252, 0.2)" />
                        <XAxis dataKey="date" stroke="#7dd3fc" fontSize={12} />
                        <YAxis stroke="#7dd3fc" />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(125, 211, 252, 0.2)' }} />
                        <Legend wrapperStyle={{color: "#e0f2fe"}}/>
                        {categories.map((cat, index) => (
                             <Area key={cat} type="monotone" dataKey={cat} stackId="1" stroke={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} fillOpacity={0.6}/>
                        ))}
                    </AreaChart>
                </ResponsiveContainer>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Umumiy tahdid darajalarining taqsimlanishi">
                     <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={threatLevelDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {threatLevelDistribution.map((entry) => (
                                    <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name as ThreatLevel]} />
                                ))}
                            </Pie>
                             <Tooltip content={<CustomTooltip />} />
                             <Legend wrapperStyle={{color: "#e0f2fe"}}/>
                        </PieChart>
                    </ResponsiveContainer>
                </Card>

                 <Card title="Eng Yuqori Tahdid Kategoriyalari">
                     <ResponsiveContainer width="100%" height={300}>
                        <BarChart
                            layout="vertical"
                            data={categories.map(cat => ({
                                name: cat,
                                count: threatsByDate.reduce((sum, d) => sum + (d[cat] || 0), 0)
                            })).sort((a,b) => b.count - a.count)}
                            margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(125, 211, 252, 0.2)"/>
                            <XAxis type="number" stroke="#7dd3fc" />
                            <YAxis dataKey="name" type="category" stroke="#7dd3fc" width={120} fontSize={12} />
                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(125, 211, 252, 0.2)' }} cursor={{fill: 'rgba(100, 116, 139, 0.1)'}} />
                            <Bar dataKey="count" fill="rgba(6, 182, 212, 0.7)" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default TrendsPage;
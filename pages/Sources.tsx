
import React from 'react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { PlatformType } from '../types';
import { ICONS } from '../constants';
import { useAppContext } from '../context/AppContext';

const PlatformIcon: React.FC<{ platform: PlatformType }> = ({ platform }) => {
    const iconPath = ICONS.platform[platform] || null;
    return (
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
            {iconPath}
        </svg>
    );
};

const Sources: React.FC = () => {
    const { sources } = useAppContext();
    return (
        <div className="space-y-6 animate-fadeIn">
            <Card title="Maʼlumot Manbalarini Boshqarish">
                <div className="flex justify-end mb-4">
                     <Button variant="primary">Yangi Manba Qoʻshish</Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-text-secondary">
                        <thead className="text-xs text-cyber-cyan-light uppercase bg-transparent">
                            <tr>
                                <th scope="col" className="p-4">Platforma</th>
                                <th scope="col" className="p-4">Manba Nomi</th>
                                <th scope="col" className="p-4">URL</th>
                                <th scope="col" className="p-4">Holati</th>
                                <th scope="col" className="p-4">Oxirgi Yangilanish</th>
                                <th scope="col" className="p-4">Davriyligi</th>
                                <th scope="col" className="p-4 text-center">Harakatlar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sources.map(source => (
                                <tr key={source.id} className="border-t border-glass-edge hover:bg-slate-800/50 transition-colors duration-200">
                                    <td className="p-4"><PlatformIcon platform={source.platform} /></td>
                                    <td className="p-4 font-medium text-text-primary">{source.name}</td>
                                    <td className="p-4 text-cyber-cyan hover:underline"><a href={source.url} target="_blank" rel="noopener noreferrer">{source.url}</a></td>
                                    <td className="p-4"><Badge level={source.status} /></td>
                                    <td className="p-4">{source.lastUpdate}</td>
                                    <td className="p-4">{source.collectionFrequency}</td>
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

export default Sources;
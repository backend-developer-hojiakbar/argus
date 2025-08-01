
import React from 'react';
import Card from '../components/ui/Card';
import { ICONS } from '../constants';

const NetworkPage: React.FC = () => {
    return (
        <Card title="Tarmoq Aloqalari Tahlili">
            <div className="text-center animate-fadeIn">
                <p className="text-text-secondary mb-6">
                    Ushbu funksiya kontentda aniqlangan mualliflar, guruhlar va asosiy ob'ektlar o'rtasidagi aloqalarning vizual grafigini taqdim etadi.
                    Bu yashirin tarmoqlarni va nufuzli shaxslarni aniqlashga yordam beradi.
                </p>
                <div className="bg-slate-900/40 p-8 rounded-lg border border-glass-edge relative backdrop-blur-sm">
                     <div className="absolute top-4 left-4 text-cyber-cyan opacity-20">
                        <svg className="w-24 h-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           {ICONS.network}
                        </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-text-primary mb-4 relative z-10">Tarmoq Grafigi Vizualizatsiyasi</h3>
                    <p className="text-text-secondary max-w-2xl mx-auto relative z-10">
                        Bu yerda dinamik grafik ko'rsatiladi, bu sizga aloqalarni o'rganish, aloqa turi bo'yicha filtrlash va faoliyat klasterlarini aniqlash imkonini beradi.
                        Ushbu funksiya hozirda ishlab chiqilmoqda.
                    </p>
                    <img src="https://i.stack.imgur.com/v1h6S.png" alt="Tarmoq grafigi namunasi" className="mt-6 mx-auto opacity-10 rounded-lg" />
                </div>
            </div>
        </Card>
    );
};

export default NetworkPage;
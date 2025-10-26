import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { EXPOS } from '../constants';

const ConferencePage: React.FC = () => {
    const { lang, content } = useLanguage();
    const mainExpo = EXPOS[0]; // Assuming we're showing the conference for the main expo

    return (
        <div>
            <div className="relative h-64 bg-primary-dark">
                 <img src="https://picsum.photos/seed/conference/1600/400" className="w-full h-full object-cover opacity-20" alt="Conference"/>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-5xl font-extrabold text-white text-center">{content.conferenceAgenda}</h1>
                 </div>
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                    <h2 className="text-3xl font-bold mb-6 text-center text-neutral-800">Day 1: October 26, 2024</h2>
                    <ul className="space-y-4">
                        {mainExpo.schedule[lang].map((item, index) => (
                            <li key={index} className="flex flex-col sm:flex-row items-start p-4 border-b last:border-b-0 hover:bg-neutral-50 rounded-md">
                                <span className="w-full sm:w-32 font-bold text-primary text-md mb-2 sm:mb-0">{item.time}</span>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-neutral-800">{item.event}</h3>
                                    {/* Placeholder for description */}
                                    <p className="text-sm text-neutral-500 mt-1">A brief description of the session will be available here soon. Stay tuned for more details on our esteemed speakers and panelists.</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ConferencePage;

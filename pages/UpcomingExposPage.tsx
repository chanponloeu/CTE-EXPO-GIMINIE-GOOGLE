import React from 'react';
import { EXPOS } from '../constants';
import { ExpoStatus } from '../types';
import ExpoCard from '../components/ExpoCard';
import { useLanguage } from '../hooks/useLanguage';

const UpcomingExposPage: React.FC = () => {
    const { content } = useLanguage();
    const upcomingExpos = EXPOS.filter(expo => expo.status === ExpoStatus.UPCOMING || expo.status === ExpoStatus.ONGOING);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-extrabold text-neutral-900 mb-2">Upcoming Expos</h1>
            <p className="text-lg text-neutral-600 mb-8">Discover and register for our exciting upcoming events.</p>
            
            {upcomingExpos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {upcomingExpos.map(expo => (
                        <ExpoCard key={expo.id} expo={expo} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white rounded-lg shadow">
                    <h2 className="text-xl font-semibold text-neutral-700">No upcoming expos at the moment.</h2>
                    <p className="text-neutral-500 mt-2">Please check back later for new events.</p>
                </div>
            )}
        </div>
    );
};

export default UpcomingExposPage;
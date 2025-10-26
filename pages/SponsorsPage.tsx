import React, { useMemo } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { SPONSORS } from '../constants';
import { Sponsor } from '../types';

const SponsorsPage: React.FC = () => {
    const { content } = useLanguage();

    const sponsorsByTier = useMemo(() => {
        return SPONSORS.reduce((acc, sponsor) => {
            if (!acc[sponsor.tier]) {
                acc[sponsor.tier] = [];
            }
            acc[sponsor.tier].push(sponsor);
            return acc;
        }, {} as Record<Sponsor['tier'], Sponsor[]>);
    }, []);

    const renderSponsorTier = (tier: Sponsor['tier'], tierSponsors: Sponsor[]) => {
        if (!tierSponsors || tierSponsors.length === 0) return null;
        
        let gridCols = 'grid-cols-2 md:grid-cols-4';
        if (tier === 'platinum') gridCols = 'grid-cols-1 md:grid-cols-2';
        if (tier === 'gold') gridCols = 'grid-cols-2 md:grid-cols-3';

        return (
            <div key={tier} className="mb-12">
                <h2 className={`text-3xl font-bold capitalize text-center mb-6 pb-2 border-b-2 ${
                    tier === 'platinum' ? 'text-blue-900 border-blue-900' :
                    tier === 'gold' ? 'text-yellow-500 border-yellow-500' :
                    'text-gray-500 border-gray-500'
                }`}>{content[tier]}</h2>
                <div className={`grid ${gridCols} gap-8 items-center`}>
                    {tierSponsors.map(sponsor => (
                        <div key={sponsor.id} className="flex justify-center items-center p-6 bg-white rounded-lg shadow-md transition-transform hover:scale-105">
                            <img src={sponsor.logoUrl} alt={sponsor.name} className="max-h-24 object-contain"/>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="relative h-64 bg-primary-dark">
                 <img src="https://picsum.photos/seed/sponsors/1600/400" className="w-full h-full object-cover opacity-20" alt="Sponsors"/>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-5xl font-extrabold text-white">{content.ourSponsors}</h1>
                 </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                 {renderSponsorTier('platinum', sponsorsByTier.platinum)}
                 {renderSponsorTier('gold', sponsorsByTier.gold)}
                 {renderSponsorTier('silver', sponsorsByTier.silver)}
            </div>
        </div>
    );
};

export default SponsorsPage;

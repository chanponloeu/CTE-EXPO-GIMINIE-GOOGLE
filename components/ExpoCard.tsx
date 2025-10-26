
import React from 'react';
import { Link } from 'react-router-dom';
import { Expo, ExpoStatus } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface ExpoCardProps {
  expo: Expo;
}

const statusStyles: Record<ExpoStatus, { bg: string; text: string; label: string }> = {
  [ExpoStatus.UPCOMING]: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Upcoming' },
  [ExpoStatus.ONGOING]: { bg: 'bg-green-100', text: 'text-green-800', label: 'Ongoing' },
  [ExpoStatus.PAST]: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Past Event' },
};

const ExpoCard: React.FC<ExpoCardProps> = ({ expo }) => {
  const { lang } = useLanguage();
  const statusInfo = statusStyles[expo.status];

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <Link to={`/expo/${expo.id}`} className="block">
        <div className="relative">
          <img className="w-full h-48 object-cover" src={expo.bannerUrl} alt={expo.title[lang]} />
          <div className={`absolute top-2 right-2 px-3 py-1 text-xs font-bold rounded-full ${statusInfo.bg} ${statusInfo.text}`}>
            {statusInfo.label}
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-neutral-800 truncate">{expo.title[lang]}</h3>
          <div className="mt-2 text-neutral-600 text-sm space-y-1">
            <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                <span>{expo.date}</span>
            </div>
            <div className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span>{expo.venue[lang]}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ExpoCard;

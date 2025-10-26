import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { EXPOS, VENDORS, SPONSORS } from '../constants';
import { useLanguage } from '../hooks/useLanguage';
import BoothMap from '../components/BoothMap';
import { Booth, Sponsor, Vendor, BoothStatus } from '../types';

type Tab = 'details' | 'map' | 'exhibitors' | 'sponsors';

const ExpoDetailPage: React.FC = () => {
  const { expoId } = useParams<{ expoId: string }>();
  const { lang, content } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>('map');
  
  const [expoData, setExpoData] = useState(() => EXPOS.find(e => e.id === expoId));
  const [selectedBooth, setSelectedBooth] = useState<Booth | null>(null);

  useEffect(() => {
    setExpoData(EXPOS.find(e => e.id === expoId));
    setSelectedBooth(null);
  }, [expoId]);

  const exhibitors = useMemo(() => {
    if (!expoData) return [];
    return VENDORS.filter(v => expoData.vendorIds.includes(v.id));
  }, [expoData]);

  const sponsors = useMemo(() => {
    if (!expoData) return [];
    return SPONSORS.filter(s => expoData.sponsorIds.includes(s.id));
  }, [expoData]);

  if (!expoData) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-2xl font-bold">Expo not found</h1>
        <Link to="/" className="text-primary mt-4 inline-block">Go back to Home</Link>
      </div>
    );
  }

  const handleSelectBooth = (booth: Booth | null) => {
    setSelectedBooth(booth);
  };

  const handleBookBooth = (boothId: string) => {
    if (!expoData) return;
    
    const boothToBook = expoData.booths.find(b => b.id === boothId);
    if (!boothToBook) return;

    setExpoData(prevExpo => {
        if (!prevExpo) return prevExpo;
        const updatedBooths = prevExpo.booths.map(b => 
            (b.id === boothId && b.status === BoothStatus.AVAILABLE) 
              ? { ...b, status: BoothStatus.PENDING } 
              : b
        );
        return { ...prevExpo, booths: updatedBooths };
    });

    setSelectedBooth(prevSelected => 
        (prevSelected && prevSelected.id === boothId) 
          ? { ...prevSelected, status: BoothStatus.PENDING } 
          : prevSelected
    );
    
    alert(`Request for Booth ${boothToBook.code} submitted. Status is now pending approval.`);
  };
  
  const TabButton: React.FC<{tabId: Tab, children: React.ReactNode}> = ({tabId, children}) => (
      <button 
          onClick={() => setActiveTab(tabId)}
          className={`px-6 py-3 font-bold rounded-t-lg transition-colors text-sm border-b-4 ${activeTab === tabId ? 'border-secondary text-primary' : 'border-transparent text-neutral-600 hover:text-primary hover:border-secondary/50'}`}
      >{children}</button>
  );

  const renderSponsorTier = (tier: Sponsor['tier'], tierSponsors: Sponsor[]) => (
    <div key={tier}>
        <h3 className="text-2xl font-bold capitalize text-primary mb-4 border-b pb-2">{content[tier]}</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {tierSponsors.map(sponsor => (
                <div key={sponsor.id} className="flex justify-center items-center p-4 bg-white rounded-lg shadow-md">
                    <img src={sponsor.logoUrl} alt={sponsor.name} className="max-h-20 object-contain"/>
                </div>
            ))}
        </div>
    </div>
  );

  return (
    <div>
      {/* Header Section */}
      <div className="relative h-64 md:h-80 bg-primary-dark">
        <img src={expoData.bannerUrl} alt={expoData.title[lang]} className="w-full h-full object-cover opacity-20"/>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold">{expoData.title[lang]}</h1>
          <p className="mt-2 text-lg">{expoData.date} | {expoData.venue[lang]}</p>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="bg-white sticky top-20 z-40 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex border-b border-neutral-300">
            <TabButton tabId="details">{content.details}</TabButton>
            {expoData.booths.length > 0 && <TabButton tabId="map">{content.floorPlan}</TabButton>}
            <TabButton tabId="exhibitors">{content.exhibitors}</TabButton>
            <TabButton tabId="sponsors">{content.sponsors}</TabButton>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === 'details' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow">
                <h2 className="text-3xl font-bold mb-4">About this Expo</h2>
                <p className="text-neutral-700 leading-relaxed">{expoData.description[lang]}</p>
            </div>
             <div className="lg:col-span-1 bg-white p-8 rounded-lg shadow">
                 <h2 className="text-3xl font-bold mb-4">{content.conference}</h2>
                 <ul className="space-y-3">
                     {expoData.schedule[lang].map((item, index) => (
                         <li key={index} className="flex">
                             <span className="w-24 font-semibold text-primary">{item.time}</span>
                             <span className="text-neutral-700">{item.event}</span>
                         </li>
                     ))}
                 </ul>
             </div>
          </div>
        )}

        {activeTab === 'map' && expoData.booths.length > 0 && (
          <BoothMap 
            booths={expoData.booths} 
            vendors={exhibitors} 
            selectedBooth={selectedBooth} 
            onSelectBooth={handleSelectBooth}
            onBookBooth={handleBookBooth}
          />
        )}

        {activeTab === 'exhibitors' && (
           <div>
               <h2 className="text-3xl font-bold mb-8">{content.exhibitors}</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                   {exhibitors.map((vendor: Vendor) => (
                       <div key={vendor.id} className="bg-white p-6 rounded-lg shadow flex items-center space-x-4">
                           <img src={vendor.logoUrl} alt={vendor.name} className="w-20 h-20 rounded-full object-cover"/>
                           <div>
                               <h3 className="text-lg font-bold">{vendor.name}</h3>
                               <p className="text-sm text-neutral-500">{vendor.category}</p>
                           </div>
                       </div>
                   ))}
               </div>
           </div>
        )}
        
        {activeTab === 'sponsors' && (
             <div>
               <h2 className="text-3xl font-bold mb-8 text-center">{content.ourSponsors}</h2>
               <div className="space-y-12">
                 {renderSponsorTier('platinum', sponsors.filter(s => s.tier === 'platinum'))}
                 {renderSponsorTier('gold', sponsors.filter(s => s.tier === 'gold'))}
                 {renderSponsorTier('silver', sponsors.filter(s => s.tier === 'silver'))}
               </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default ExpoDetailPage;
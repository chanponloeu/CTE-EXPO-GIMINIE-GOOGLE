import React from 'react';
import { Booth, BoothStatus, Vendor } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface BoothMapProps {
  booths: Booth[];
  vendors: Vendor[];
  selectedBooth: Booth | null;
  onSelectBooth: (booth: Booth | null) => void;
  onBookBooth: (boothId: string) => void;
}

const boothStatusColors: Record<BoothStatus, string> = {
  [BoothStatus.AVAILABLE]: 'fill-green-500 hover:fill-green-600',
  [BoothStatus.PENDING]: 'fill-yellow-500 hover:fill-yellow-600',
  [BoothStatus.BOOKED]: 'fill-red-500 hover:fill-red-600',
};

const BoothInfoPanel: React.FC<{ booth: Booth; vendor?: Vendor; onBook: () => void }> = ({ booth, vendor, onBook }) => {
    const { content } = useLanguage();
    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-primary mb-4">{content.boothInfo}</h3>
            <div className="space-y-3 text-sm">
                <p><strong>{content.boothCode}:</strong> <span className="font-mono bg-neutral-100 px-2 py-1 rounded">{booth.code}</span></p>
                <p><strong>{content.boothSize}:</strong> {booth.size}</p>
                <p><strong>{content.boothPrice}:</strong> ${booth.price.toLocaleString()}</p>
                <p><strong>{content.boothStatus}:</strong> 
                    <span className={`capitalize ml-2 font-semibold ${
                        booth.status === BoothStatus.AVAILABLE ? 'text-green-600' :
                        booth.status === BoothStatus.PENDING ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                        {booth.status === BoothStatus.AVAILABLE ? content.available : booth.status === BoothStatus.PENDING ? content.pending : content.booked}
                    </span>
                </p>
            </div>
            {vendor && (
                 <div className="mt-6 pt-4 border-t">
                    <h4 className="text-lg font-bold text-neutral-800 mb-2">{content.exhibitorInfo}</h4>
                    <div className="flex items-center space-x-3">
                        <img src={vendor.logoUrl} alt={vendor.name} className="w-12 h-12 rounded-full object-cover"/>
                        <div>
                            <p className="font-semibold">{vendor.name}</p>
                            <p className="text-xs text-neutral-500">{vendor.category}</p>
                        </div>
                    </div>
                </div>
            )}
            {booth.status === BoothStatus.AVAILABLE && (
                <button 
                    onClick={onBook}
                    className="mt-6 w-full bg-primary text-white py-2 px-4 rounded-md font-semibold hover:bg-primary-dark transition-colors"
                >
                    {content.bookThisBooth}
                </button>
            )}
        </div>
    );
}

const BoothMap: React.FC<BoothMapProps> = ({ booths, vendors, selectedBooth, onSelectBooth, onBookBooth }) => {
  const getVendorForBooth = (booth: Booth) => {
    return vendors.find(v => v.id === booth.vendorId);
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white p-4 rounded-lg shadow-lg overflow-x-auto">
        <svg viewBox="0 0 300 200" className="min-w-[500px]">
          {booths.map((booth) => (
            <g key={booth.id} onClick={() => onSelectBooth(booth)} className="cursor-pointer">
              <rect
                x={booth.x}
                y={booth.y}
                width={booth.width}
                height={booth.height}
                className={`${boothStatusColors[booth.status]} stroke-neutral-400 stroke-1 transition-all duration-300 ${selectedBooth?.id === booth.id ? 'stroke-accent stroke-[3px]' : ''}`}
                rx="2"
              />
              <text
                x={booth.x + booth.width / 2}
                y={booth.y + booth.height / 2}
                textAnchor="middle"
                dy=".3em"
                className="text-[8px] font-semibold fill-white pointer-events-none"
              >
                {booth.code}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="lg:col-span-1">
        {selectedBooth ? (
            <div key={selectedBooth.id} className="animate-fade-in-down">
                <BoothInfoPanel 
                    booth={selectedBooth} 
                    vendor={getVendorForBooth(selectedBooth)} 
                    onBook={() => onBookBooth(selectedBooth.id)}
                />
            </div>
        ) : (
          <div className="flex items-center justify-center h-full bg-neutral-50 p-6 rounded-lg shadow-inner text-neutral-500">
            <p>Select a booth on the floor plan to see details.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BoothMap;
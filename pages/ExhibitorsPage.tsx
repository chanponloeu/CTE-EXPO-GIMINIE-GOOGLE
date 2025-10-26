import React, { useState, useMemo } from 'react';
import { VENDORS } from '../constants';
import { useLanguage } from '../hooks/useLanguage';
import { Vendor } from '../types';

const ExhibitorsPage: React.FC = () => {
  const { content } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const categories = useMemo(() => ['All', ...new Set(VENDORS.map(v => v.category))], []);

  const filteredVendors = useMemo(() => {
    return VENDORS.filter(vendor => {
      const matchesCategory = selectedCategory === 'All' || vendor.category === selectedCategory;
      const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-extrabold text-neutral-900 mb-2">{content.exhibitorList}</h1>
      <p className="text-lg text-neutral-600 mb-8">Browse our directory of valued exhibitors.</p>
      
      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="w-full md:w-1/3">
          <label htmlFor="search" className="sr-only">{content.searchByName}</label>
          <input
            type="text"
            id="search"
            placeholder={content.searchByName}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-primary focus:border-primary"
          />
        </div>
        <div className="w-full md:w-1/3">
           <label htmlFor="category" className="sr-only">{content.filterByCategory}</label>
           <select
             id="category"
             value={selectedCategory}
             onChange={(e) => setSelectedCategory(e.target.value)}
             className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:ring-primary focus:border-primary"
           >
             {categories.map(cat => <option key={cat} value={cat}>{cat === 'All' ? content.all : cat}</option>)}
           </select>
        </div>
      </div>
      
      {/* Exhibitor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredVendors.map((vendor: Vendor) => (
          <div key={vendor.id} className="bg-white rounded-lg shadow-lg overflow-hidden text-center p-6 transform transition-transform hover:-translate-y-1">
            <img src={vendor.logoUrl} alt={vendor.name} className="w-24 h-24 mx-auto rounded-full object-cover mb-4 border-4 border-neutral-200" />
            <h3 className="text-lg font-bold text-neutral-800">{vendor.name}</h3>
            <p className="text-sm text-primary font-semibold mt-1">{vendor.category}</p>
            <p className="text-xs text-neutral-600 mt-2 h-16 overflow-hidden">{vendor.description}</p>
            <a href={vendor.website} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm text-primary hover:underline">
              Visit Website &rarr;
            </a>
          </div>
        ))}
      </div>
       {filteredVendors.length === 0 && (
         <div className="text-center py-16 bg-white rounded-lg shadow">
           <h2 className="text-xl font-semibold text-neutral-700">No exhibitors found.</h2>
           <p className="text-neutral-500 mt-2">Try adjusting your search or filter criteria.</p>
         </div>
       )}
    </div>
  );
};

export default ExhibitorsPage;

import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { Link } from 'react-router-dom';

const VendorDashboardPage: React.FC = () => {
    const { content } = useLanguage();

    // Mock data for the vendor
    const vendor = {
        name: 'Tech Solutions Inc.',
        logoUrl: 'https://picsum.photos/seed/v1/200',
        joinedExpos: [
            { id: 'tech-expo-2024', name: 'Cambodia Tech Expo 2024', status: 'Approved' },
            { id: 'build-con-2023', name: 'Build & Construction Expo 2023', status: 'Completed' },
        ],
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-extrabold text-neutral-900 mb-8">Vendor Dashboard</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Panel: Vendor Profile */}
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-lg text-center">
                    <img src={vendor.logoUrl} alt={vendor.name} className="w-32 h-32 mx-auto rounded-full object-cover mb-4 border-4 border-primary" />
                    <h2 className="text-2xl font-bold">{vendor.name}</h2>
                    <p className="text-neutral-500">Exhibitor</p>
                    <button className="mt-6 w-full py-2 px-4 bg-primary text-white font-semibold rounded-md hover:bg-primary-dark transition-colors">
                        Edit Profile
                    </button>
                    <button className="mt-2 w-full py-2 px-4 border border-red-500 text-red-500 font-semibold rounded-md hover:bg-red-500 hover:text-white transition-colors">
                        Log Out
                    </button>
                </div>

                {/* Right Panel: Actions and Expos */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold mb-4">Your Expos</h3>
                        <div className="divide-y divide-neutral-200">
                            {vendor.joinedExpos.map(expo => (
                                <div key={expo.id} className="py-4 flex justify-between items-center">
                                    <div>
                                        <Link to={`/expo/${expo.id}`} className="font-semibold text-primary hover:underline">{expo.name}</Link>
                                        <p className="text-sm text-neutral-500">Status: {expo.status}</p>
                                    </div>
                                    <button className="text-sm py-1 px-3 border border-neutral-300 rounded-md hover:bg-neutral-100">
                                        Manage Booth
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold mb-4">Find New Opportunities</h3>
                        <p className="text-neutral-600 mb-4">Browse and apply to join new and upcoming expos.</p>
                        <Link to="/expos/upcoming" className="inline-block py-2 px-6 bg-secondary text-primary-dark font-bold rounded-md hover:opacity-90 transition-opacity">
                            Browse Upcoming Expos
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VendorDashboardPage;

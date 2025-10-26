
import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

const ContactPage: React.FC = () => {
    const { content } = useLanguage();

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-neutral-900">{content.contactUs}</h1>
                <p className="mt-2 text-lg text-neutral-600">{content.getInTouch}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Contact Form */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold mb-6 text-neutral-800">{content.sendMessage}</h2>
                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-neutral-700">Name</label>
                                <input type="text" id="name" className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-neutral-700">Email</label>
                                <input type="email" id="email" className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                            </div>
                        </div>
                        <div className="mt-6">
                            <label htmlFor="subject" className="block text-sm font-medium text-neutral-700">Subject</label>
                            <input type="text" id="subject" className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
                        </div>
                        <div className="mt-6">
                            <label htmlFor="message" className="block text-sm font-medium text-neutral-700">Message</label>
                            <textarea id="message" rows={5} className="mt-1 block w-full px-3 py-2 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"></textarea>
                        </div>
                        <div className="mt-6">
                            <button type="submit" className="w-full py-3 px-4 bg-primary text-white font-semibold rounded-md shadow-sm hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                                {content.sendMessage}
                            </button>
                        </div>
                    </form>
                </div>
                
                {/* Contact Info & Map */}
                <div className="space-y-8">
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold mb-4 text-neutral-800">{content.ourOffice}</h2>
                        <div className="space-y-3 text-neutral-700">
                            <p><strong>{content.address}:</strong> {content.address}</p>
                            <p><strong>{content.phone}:</strong> +855 23 456 789</p>
                            <p><strong>{content.email}:</strong> info@globalexpo.com</p>
                        </div>
                    </div>
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                        <img src="https://picsum.photos/seed/map/800/400" alt="Map" className="w-full h-64 object-cover" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;

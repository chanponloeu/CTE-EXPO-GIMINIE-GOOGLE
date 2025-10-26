import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

const AboutPage: React.FC = () => {
    const { content } = useLanguage();

    return (
        <div className="bg-white">
            <div className="relative h-64 bg-primary-dark">
                 <img src="https://picsum.photos/seed/about/1600/400" className="w-full h-full object-cover opacity-20" alt="Our Team"/>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <h1 className="text-5xl font-extrabold text-white">About Us</h1>
                 </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-neutral-800 text-center mb-8">Pioneering Exhibitions in Cambodia</h2>
                    <div className="prose lg:prose-xl max-w-none text-neutral-700 space-y-6">
                        <p>Global Expo Platform has been at the forefront of the event management industry for over a decade. We specialize in creating dynamic, large-scale exhibitions that connect industries, foster innovation, and drive economic growth.</p>
                        <p>Our mission is to provide a world-class platform for businesses to showcase their products and services, network with key stakeholders, and gain valuable market insights. We are committed to excellence and delivering unforgettable experiences for both exhibitors and visitors.</p>
                    </div>
                </div>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="bg-neutral-100 p-8 rounded-lg">
                        <h3 className="text-4xl font-bold text-primary">10+</h3>
                        <p className="mt-2 text-lg font-semibold text-neutral-700">Years of Experience</p>
                    </div>
                    <div className="bg-neutral-100 p-8 rounded-lg">
                        <h3 className="text-4xl font-bold text-primary">150+</h3>
                        <p className="mt-2 text-lg font-semibold text-neutral-700">Successful Events</p>
                    </div>
                    <div className="bg-neutral-100 p-8 rounded-lg">
                        <h3 className="text-4xl font-bold text-primary">5,000+</h3>
                        <p className="mt-2 text-lg font-semibold text-neutral-700">Valued Exhibitors</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
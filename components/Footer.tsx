import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

const Footer: React.FC = () => {
    const { content } = useLanguage();
    const mainExpoId = 'tech-expo-2024';

    return (
        <footer className="bg-neutral-800 text-white">
            <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2">
                           <span className="font-extrabold text-2xl text-white tracking-wider">CTE<span className="text-secondary">2024</span></span>
                        </Link>
                        <p className="text-neutral-400 mt-4 text-sm">
                           The largest Tech Expo in Cambodia, focusing on the Digital Economy and Society.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-neutral-300 tracking-wider uppercase">Quick Links</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/exhibitors" className="text-base text-neutral-400 hover:text-white">{content.exhibitorList}</Link></li>
                            <li><Link to={`/floor-plan/${mainExpoId}`} className="text-base text-neutral-400 hover:text-white">{content.floorPlan}</Link></li>
                            <li><Link to="/conference" className="text-base text-neutral-400 hover:text-white">{content.conference}</Link></li>
                            <li><Link to="/sponsors" className="text-base text-neutral-400 hover:text-white">{content.sponsors}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-neutral-300 tracking-wider uppercase">Contact Info</h3>
                        <ul className="mt-4 space-y-3 text-sm text-neutral-400">
                           <li className="flex items-start"><span className="mr-2 mt-1">&#10148;</span> {content.address}</li>
                           <li className="flex items-start"><span className="mr-2 mt-1">&#10148;</span> {content.phone}: +855 23 456 789</li>
                           <li className="flex items-start"><span className="mr-2 mt-1">&#10148;</span> {content.email}: info@cte2024.com</li>
                        </ul>
                    </div>
                     <div>
                        <h3 className="text-sm font-semibold text-neutral-300 tracking-wider uppercase">Organized By</h3>
                        <div className="flex space-x-4 mt-4">
                           <div className="bg-white p-2 rounded">
                             <img src="https://picsum.photos/seed/org1/100/50" alt="Organizer 1" className="h-8"/>
                           </div>
                            <div className="bg-white p-2 rounded">
                             <img src="https://picsum.photos/seed/org2/100/50" alt="Organizer 2" className="h-8"/>
                           </div>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t border-neutral-700 pt-8 md:flex md:items-center md:justify-between">
                    <p className="text-center text-sm text-neutral-400">&copy; {new Date().getFullYear()} Cambodia Tech Expo. All rights reserved.</p>
                     <div className="flex justify-center space-x-6 md:order-2 mt-4 md:mt-0">
                        {/* Add social links here */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import LanguageSwitcher from './LanguageSwitcher';

const Header: React.FC = () => {
  const { content } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mainExpoId = 'tech-expo-2024';

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `py-2 px-3 rounded-md text-sm font-semibold transition-colors ${
      isActive
        ? 'bg-secondary text-primary-dark'
        : 'text-white hover:bg-white/10'
    }`;

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-2 px-4 text-base font-medium rounded-md ${
      isActive ? 'bg-primary text-white' : 'text-neutral-700 hover:bg-neutral-200'
    }`;

  return (
    <header className="bg-primary shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center space-x-2">
               <span className="font-extrabold text-2xl text-white tracking-wider">CTE<span className="text-secondary">2024</span></span>
            </Link>
          </div>
          <nav className="hidden lg:flex items-center space-x-4">
            <NavLink to="/" className={navLinkClass}>{content.home}</NavLink>
            <NavLink to="/exhibitors" className={navLinkClass}>{content.exhibitorList}</NavLink>
            <NavLink to={`/floor-plan/${mainExpoId}`} className={navLinkClass}>{content.floorPlan}</NavLink>
            <NavLink to="/conference" className={navLinkClass}>{content.conference}</NavLink>
            <NavLink to="/sponsors" className={navLinkClass}>{content.sponsors}</NavLink>
            <NavLink to="/contact" className={navLinkClass}>{content.contact}</NavLink>
          </nav>
          <div className="hidden lg:flex items-center space-x-4">
             <Link to="/vendor/dashboard" className="py-2 px-4 text-white text-sm font-semibold hover:text-secondary transition-colors">
              {content.exhibitorLogin}
            </Link>
             <Link to="/vendor/dashboard" className="py-2 px-5 bg-secondary text-primary-dark rounded-full text-sm font-bold hover:opacity-90 transition-opacity">
              {content.bookABooth}
            </Link>
            <LanguageSwitcher />
          </div>
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-secondary hover:bg-white/10 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="lg:hidden bg-white" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={mobileNavLinkClass}>{content.home}</NavLink>
            <NavLink to="/exhibitors" className={mobileNavLinkClass}>{content.exhibitorList}</NavLink>
            <NavLink to={`/floor-plan/${mainExpoId}`} className={mobileNavLinkClass}>{content.floorPlan}</NavLink>
            <NavLink to="/conference" className={mobileNavLinkClass}>{content.conference}</NavLink>
            <NavLink to="/sponsors" className={mobileNavLinkClass}>{content.sponsors}</NavLink>
            <NavLink to="/contact" className={mobileNavLinkClass}>{content.contact}</NavLink>
            <div className="border-t border-neutral-200 my-2"></div>
            <Link to="/vendor/dashboard" className="block w-full text-left py-2 px-4 text-base font-medium rounded-md text-primary bg-primary/10 hover:bg-primary/20">
              {content.exhibitorLogin}
            </Link>
            <Link to="/vendor/dashboard" className="block w-full text-left py-2 px-4 text-base font-medium rounded-md text-primary-dark bg-secondary/80 hover:bg-secondary">
              {content.bookABooth}
            </Link>
            <div className="pt-2 px-3">
               <LanguageSwitcher />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
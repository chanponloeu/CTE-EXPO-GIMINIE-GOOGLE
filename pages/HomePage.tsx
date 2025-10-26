import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { EXPOS, SPONSORS, VENDORS } from '../constants';
import Countdown from '../components/Countdown';

const HomePage: React.FC = () => {
  const { lang, content } = useLanguage();
  const mainExpo = EXPOS[0];
  const targetDate = "2024-10-26T09:00:00";
  const featuredExhibitors = VENDORS.slice(0, 6);
  
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative text-white" style={{background: 'linear-gradient(to right, #0D47A1, #1976D2)'}}>
        <div className="absolute inset-0">
          <img src="https://picsum.photos/seed/hero/1600/800" className="w-full h-full object-cover opacity-10" alt="Expo background"/>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">{content.heroTitle}</h1>
          <p className="mt-4 text-lg md:text-xl text-neutral-200 font-semibold">{content.heroDate}</p>
          <p className="mt-1 text-lg md:text-xl text-neutral-200">{content.heroVenue}</p>
          <div className="mt-8">
             <Countdown targetDate={targetDate} />
          </div>
          <div className="mt-10 flex justify-center space-x-4">
            <Link
              to="/vendor/dashboard"
              className="inline-block bg-secondary text-primary-dark font-bold py-3 px-8 rounded-full hover:opacity-90 transition-transform hover:scale-105"
            >
              {content.bookABooth}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-neutral-100 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <h3 className="text-4xl font-bold text-primary">15,000+</h3>
              <p className="text-neutral-600 font-semibold">{content.visitors}</p>
            </div>
            <div className="p-4">
              <h3 className="text-4xl font-bold text-primary">200+</h3>
              <p className="text-neutral-600 font-semibold">{content.booths}</p>
            </div>
            <div className="p-4">
              <h3 className="text-4xl font-bold text-primary">50+</h3>
              <p className="text-neutral-600 font-semibold">{content.speakers}</p>
            </div>
             <div className="p-4">
              <h3 className="text-4xl font-bold text-primary">30+</h3>
              <p className="text-neutral-600 font-semibold">{content.sessions}</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* About The Event Section */}
      <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                      <h2 className="text-3xl font-bold text-neutral-800 mb-4">{content.aboutTheEvent}</h2>
                      <p className="text-neutral-600 leading-relaxed">{mainExpo.description[lang]}</p>
                       <Link to={`/floor-plan/${mainExpo.id}`} className="mt-6 inline-block bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-dark transition-colors">
                          View Floor Plan
                       </Link>
                  </div>
                  <div>
                      <img src="https://picsum.photos/seed/about-event/600/400" alt="About CTE" className="rounded-lg shadow-xl w-full"/>
                  </div>
              </div>
          </div>
      </section>

       {/* Conference Agenda Section */}
      <section className="py-16 bg-neutral-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-neutral-800 text-center mb-8">{content.conferenceAgenda}</h2>
            <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg">
                <ul className="space-y-4">
                     {mainExpo.schedule[lang].slice(0, 4).map((item, index) => (
                         <li key={index} className="flex items-center p-3 border-b last:border-b-0">
                             <span className="w-28 font-bold text-primary text-sm">{item.time}</span>
                             <span className="text-neutral-700 flex-1">{item.event}</span>
                         </li>
                     ))}
                </ul>
            </div>
             <div className="text-center mt-8">
                <Link to="/conference" className="text-primary hover:underline font-semibold">{content.viewFullAgenda} &rarr;</Link>
            </div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-neutral-800 text-center mb-10">{content.ourSponsors}</h2>
          <div className="flex justify-center items-center flex-wrap gap-8 md:gap-12">
            {SPONSORS.map(sponsor => (
              <div key={sponsor.id} className="grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
                 <img src={sponsor.logoUrl} alt={sponsor.name} className="h-12 md:h-16 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
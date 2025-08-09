import React from 'react';
import { ArrowRightIcon, EnergyIcon, SavingsIcon } from './Icons';
import WavyBackground from './WavyBackground';





const Hero: React.FC = () => {
  return (
    <section id="home" className="py-12 lg:py-16">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Left Column */}
          <div 
            className="lg:col-span-3 bg-dark text-white p-10 lg:p-12 rounded-3xl flex flex-col relative overflow-hidden"
          >
            <WavyBackground />
            <div className="relative z-10 flex flex-col flex-grow">
              <h1 className="text-4xl sm:text-[42px] md:text-5xl font-bold leading-tight tracking-tight">
                Cancal Engineering:<br/>Saving Cost with Green Energy
              </h1>
              <p className="mt-6 text-lg text-text-light max-w-lg">
                Your trusted partner in Electrical, Mechanical, and Contracting services, delivering world-class engineering solutions.
              </p>
              <div className="mt-auto pt-8 flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-primary text-white font-semibold rounded-full hover:brightness-95 transition-all w-full sm:w-auto">
                  Get a Free Quote
                  <span className="bg-white/20 rounded-full p-1.5"><ArrowRightIcon className="w-5 h-5" /></span>
                </button>
                <button className="inline-flex items-center justify-center px-6 py-4 border border-white/50 text-white font-semibold rounded-full hover:bg-white/10 transition-colors w-full sm:w-auto">
                  Learn More About Solar Energy
                </button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-6">
            
            <div className="bg-gradient-to-br from-primary/10 to-background/10 p-6 rounded-3xl flex flex-col">
              <div className="bg-dark text-white p-2 rounded-full shadow-sm self-start">
                <EnergyIcon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-dark mt-4">Energy Independence</h3>
              <p className="text-sm text-text-body mt-2">
                Enjoy energy security with your own renewable power source.
              </p>
            </div>
            
            <div className="relative overflow-hidden rounded-3xl aspect-square">
              <img src="https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Expansive solar farm under a clear blue sky" className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-black/10"></div>
            </div>

            <div className="relative overflow-hidden rounded-3xl aspect-square">
              <img src="https://images.pexels.com/photos/8961065/pexels-photo-8961065.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Engineers planning a solar panel installation on a rooftop" className="absolute inset-0 w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-black/10"></div>
            </div>

            <div className="bg-primary text-white p-6 rounded-3xl flex flex-col">
              <div className="bg-white/20 p-2 rounded-full self-start">
                 <SavingsIcon className="w-6 h-6 text-white"/>
              </div>
              <h3 className="text-xl font-bold text-white mt-4">Significant Savings</h3>
              <p className="text-sm text-text-light mt-2">
                Lower your electricity bills and enjoy a strong return on investment.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { ShieldCheckIcon } from './Icons';

const ExperiencedTeamIllustration = () => (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 h-[244px] flex items-center justify-center">
        <div className="relative w-40 h-40 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse"></div>
            <svg className="w-20 h-20 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.512 2.72a3 3 0 01-4.682-2.72 9.094 9.094 0 013.741.479M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        </div>
    </div>
);

const CostEffectiveIllustration = () => (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 h-[244px] flex items-center justify-center">
        <div className="relative w-40 h-40 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full"></div>
            <svg className="w-20 h-20 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.826-1.106-2.156 0-2.982.553-.414 1.282-.622 2.003-.622m0 0c.045 0 .089.006.134.018M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z" />
            </svg>
        </div>
    </div>
);

const OEMIllustration = () => (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 h-[244px] flex items-center justify-center overflow-hidden">
        <div className="grid grid-cols-3 gap-4 w-48">
            <div className="h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-500 text-sm">ABB</div>
            <div className="h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-500 text-sm">Victron</div>
            <div className="h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-500 text-sm">Siemens</div>
            <div className="h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-500 text-sm col-span-2">Schneider</div>
            <div className="h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-500 text-sm">Fronius</div>
            <div className="h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center font-bold text-slate-500 text-sm">Legrand</div>
        </div>
    </div>
);


const QualityIllustration = () => (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 h-[244px] flex items-center justify-center">
        <div className="relative w-40 h-40 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full animate-pulse"></div>
            <svg className="w-20 h-20 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </div>
    </div>
);


const steps = [
  {
    number: '01',
    title: 'Experienced Team',
    description: 'We have experienced Engineers and Technicians to deliver the best engineering solutions.',
    imageComponent: <ExperiencedTeamIllustration />
  },
  {
    number: '02',
    title: 'Cost-Effective Solutions',
    description: 'We proffer solutions to save cost, and render complete solutions for maximum value.',
    imageComponent: <CostEffectiveIllustration />
  },
  {
    number: '03',
    title: 'OEM Familiarity',
    description: 'We work with top brands like Schneider, ABB, and Siemens to ensure quality components.',
    imageComponent: <OEMIllustration />
  },
  {
    number: '04',
    title: 'Commitment to Quality',
    description: 'We will complete your project to your satisfaction in a professional and timely manner.',
    imageComponent: <QualityIllustration />
  }
];

const WhyChoose: React.FC = () => {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <h2 className="text-3xl lg:text-4xl font-bold text-dark flex flex-col sm:flex-row items-center justify-center gap-4">
            Why Choose Cancal
            <div className="inline-block relative shrink-0">
              <div className="absolute inset-0 bg-primary/20 transform -rotate-6 rounded-xl"></div>
              <div className="relative p-2.5 bg-primary/10 rounded-xl">
                <ShieldCheckIcon className="w-7 h-7 text-primary" />
              </div>
            </div>
          </h2>
        </div>

        <div className="relative max-w-sm md:max-w-3xl mx-auto">
          {/* Timeline vertical bar for medium screens and up */}
          <div className="hidden md:block absolute top-10 bottom-10 right-10 w-0.5 bg-primary/30" aria-hidden="true" />
          
          <div className="space-y-16">
            {steps.map((step) => (
              <div key={step.number} className="md:grid md:grid-cols-[1fr_auto] md:gap-x-12 lg:gap-x-20 md:items-center">
                
                {/* Number Circle & Mobile Title */}
                <div className="flex items-center gap-4 md:order-2 md:justify-center mb-4 md:mb-0">
                  <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-primary rounded-full text-white font-bold text-2xl shadow-lg border-4 border-slate-50 z-10">
                    {step.number}
                  </div>
                  <h3 className="md:hidden text-xl font-bold text-dark">{step.title}</h3>
                </div>

                {/* Card */}
                <div className="md:order-1">
                  <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100">
                    {step.imageComponent}
                    <h3 className="hidden md:block text-xl font-bold text-dark mt-6">{step.title}</h3>
                    <p className="mt-2 text-text-body">{step.description}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
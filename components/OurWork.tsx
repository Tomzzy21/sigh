
import React, { useState } from 'react';
import { ArrowUpIcon, ArrowDownIcon, ArrowRightIcon } from './Icons';

const projects = [
  {
    type: 'Type A',
    title: '1600A ON/OFF GRID Totalizing Panel',
    description: 'A comprehensive panel for PV, BESS, Grid, and Generator integration.',
    imageUrl: 'https://images.pexels.com/photos/8967663/pexels-photo-8967663.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      'PV+BESS+GRID+GEN+OUTPUT LOAD',
      'On/Off Grid Capability',
      'Advanced Totalizing Functionality',
    ],
    tag: 'Advanced Control',
  },
  {
    type: 'Type B',
    title: '3200A Synchronizing Panel for 5 Generators',
    description: 'Designed for synchronizing up to 5 generators for reliable power distribution.',
    imageUrl: 'https://images.pexels.com/photos/267676/pexels-photo-267676.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      'Synchronization for 5 Generators',
      'High Current Capacity (3200A)',
      'Reliable Power Management',
    ],
    tag: 'Power Sync',
  },
  {
    type: 'Type C',
    title: '4000A Automatic Transfer Switch Panel',
    description: 'High-capacity ATS panel for seamless power source switching.',
    imageUrl: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      '4000A Capacity',
      'Fully Automatic Source Transfer',
      'Ensures Uninterrupted Power Continuity',
    ],
    tag: 'Seamless Transfer',
  },
  {
    type: 'Type D',
    title: 'GTAG Solar Installation Projects',
    description: 'Multi-location solar projects across Makurdi, Kaduna, and Abuja.',
    imageUrl: 'https://images.pexels.com/photos/4148421/pexels-photo-4148421.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      'Residential & Commercial Installations',
      'Multi-City Rollout Expertise',
      'Turnkey Solar Solutions',
    ],
    tag: 'Multi-Site Project',
  },
  {
    type: 'Type E',
    title: '800A MCC for Mid-Western Tank Farm',
    description: 'Motor Control Center installation for an industrial facility in Kwalle, Delta State.',
    imageUrl: 'https://images.pexels.com/photos/221016/pexels-photo-221016.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    features: [
      '800A Motor Control Center (MCC)',
      'Heavy Industrial Application',
      'Installation in Kwalle, Delta State',
    ],
    tag: 'Industrial Control',
  },
];

type AccordionItemProps = {
  project: typeof projects[0];
  isOpen: boolean;
  onToggle: () => void;
};

const AccordionItem: React.FC<AccordionItemProps> = ({ project, isOpen, onToggle }) => {
  const { type, title, description, imageUrl, features, tag } = project;
  return (
    <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'bg-background rounded-2xl' : 'border-b border-stroke'}`}>
      <div className={`flex justify-between items-center cursor-pointer ${isOpen ? 'p-6 pb-4' : 'py-6'}`} onClick={onToggle}>
        <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-primary rounded-full flex-shrink-0 animate-glow"></span>
            <span className="font-medium text-slate-500 text-sm hidden sm:inline">{type}</span>
          </div>
          <h3 className="font-semibold text-dark text-base md:text-lg flex-1 truncate">{title}</h3>
        </div>
        <div className="flex items-center gap-4 md:gap-6 ml-4 flex-shrink-0">
          <p className="text-text-body text-sm hidden lg:block max-w-xs">{description}</p>
          <button aria-label={isOpen ? "Collapse" : "Expand"} className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-white hover:bg-slate-100' : 'bg-slate-100 hover:bg-slate-200'}`}>
            {isOpen ? <ArrowUpIcon className="w-5 h-5 text-slate-600" /> : <ArrowDownIcon className="w-5 h-5 text-slate-600" />}
          </button>
        </div>
      </div>
      
      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${isOpen ? 'px-6 pb-6 pt-0' : 'pt-4'}`}>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img src={imageUrl} alt={title} className="w-full h-full object-cover"/>
            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm text-dark text-xs font-semibold px-3 py-1.5 rounded-full">{tag}</div>
          </div>
          <div className="flex flex-col">
            <ul className="space-y-4 mb-8">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-text-body">{feature}</span>
                </li>
              ))}
            </ul>
            <button className="mt-auto inline-flex items-center justify-center gap-2 bg-dark text-white font-semibold rounded-full hover:bg-gray-800 transition-colors pl-6 pr-4 py-3 text-sm self-start">
              <span>Book Consultation</span>
              <ArrowRightIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const OurWork: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="our-work" className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-dark">
            Our Proven Track Record
          </h2>
          <p className="mt-4 text-lg text-text-body">
            Explore a selection of our successfully completed projects, showcasing our expertise and commitment to quality.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <div className="flex flex-col gap-y-4">
            {projects.map((project, index) => (
              <AccordionItem 
                key={index}
                project={project}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurWork;
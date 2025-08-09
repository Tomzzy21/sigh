
import React, { useState, useLayoutEffect, useRef, forwardRef } from 'react';
import { FeaturePin01Icon, FeaturePin02Icon, FeaturePin03Icon, FeaturePin04Icon } from './Icons';

const services = [
  {
    number: '01',
    title: 'EPC Solutions',
    description: 'Complete end-to-end service, from engineering and procurement to construction.',
    icon: <FeaturePin01Icon className="w-10 h-10" />,
    position: 'absolute top-0 right-4 sm:right-8 lg:right-16',
    rotation: 'rotate-3',
    imageUrl: 'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    number: '02',
    title: 'Renewable Energy Systems',
    description: 'Custom solar, inverter, and battery systems, including EV charging stations.',
    icon: <FeaturePin02Icon className="w-10 h-10" />,
    position: 'absolute top-1/4 left-4 sm:left-8 lg:left-16',
    rotation: '-rotate-3',
    imageUrl: 'https://images.pexels.com/photos/18029579/pexels-photo-18029579/free-photo-of-power-storage-unit-for-solar-panels.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    number: '03',
    title: 'Advanced Panel Manufacturing',
    description: 'We build custom MCC, AC/DC, and synchronization panels for LV & MV systems.',
    icon: <FeaturePin03Icon className="w-10 h-10" />,
    position: 'absolute top-2/4 right-0',
    rotation: 'rotate-2',
    imageUrl: 'https://images.pexels.com/photos/577514/pexels-photo-577514.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    number: '04',
    title: 'Installation & Maintenance',
    description: 'Expert installation, retrofitting, and ongoing maintenance for all our systems.',
    icon: <FeaturePin04Icon className="w-10 h-10" />,
    position: 'absolute top-3/4 left-0',
    rotation: '-rotate-2',
    imageUrl: 'https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
];

const ServiceCard = forwardRef<HTMLDivElement, Omit<(typeof services)[0], 'position'>>(
  ({ number, title, description, icon, rotation, imageUrl }, ref) => {
    return (
      <div ref={ref} className={`relative group w-64 h-72 lg:w-72 lg:h-80 ${rotation} transition-transform duration-300 hover:!rotate-0 hover:scale-105 z-10`}>
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20 w-10 h-10">
              {icon}
          </div>
          
          <div className="relative bg-dark pt-10 pb-6 px-6 rounded-xl shadow-lg border border-stroke overflow-hidden h-full flex flex-col">
            <img src={imageUrl} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent"></div>

            <div className="relative text-slate-400 font-mono text-lg">//<span>{number}</span></div>
            <div className="relative mt-auto">
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-text-light">{description}</p>
            </div>
          </div>
      </div>
    );
  }
);
ServiceCard.displayName = "ServiceCard";


const Services: React.FC = () => {
  const [paths, setPaths] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const calculatePaths = () => {
      const containerNode = containerRef.current;
      const cardNodes = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      
      if (!containerNode || cardNodes.length !== services.length) {
        return;
      }

      const containerRect = containerNode.getBoundingClientRect();
      
      const points = cardNodes.map(node => {
        const rect = node.getBoundingClientRect();
        return {
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2,
        };
      });

      const newPaths: string[] = [];
      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i+1];
        
        const deltaX = p2.x - p1.x;
        const controlPointOffset = Math.abs(deltaX) * 0.55;

        const cp1x = p1.x + controlPointOffset * (deltaX > 0 ? 1 : -1);
        const cp1y = p1.y;
        const cp2x = p2.x - controlPointOffset * (deltaX > 0 ? 1 : -1);
        const cp2y = p2.y;

        newPaths.push(`M ${p1.x} ${p1.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`);
      }
      setPaths(newPaths);
    };
    
    // Use a timeout to ensure positions are final after initial render
    const timeoutId = setTimeout(calculatePaths, 100);
    window.addEventListener('resize', calculatePaths);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', calculatePaths);
    };
  }, []);

  return (
    <section id="our-services" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-dark">
            Why Choose Our Services
          </h2>
          <p className="mt-4 text-lg text-text-body">
            Your end-to-end solar solution, engineered for performance, reliability, and peace of mind.
          </p>
        </div>

        <div className="relative mt-12 lg:mt-24">
          
          <div ref={containerRef} className="relative h-[1300px] md:h-[1100px] lg:h-[900px] max-w-5xl mx-auto">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                {paths.map((path, index) => (
                  <path
                    key={index}
                    d={path}
                    stroke={index % 2 !== 0 ? "#EC4899" : "#8B5CF6"}
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="6 4"
                  />
                ))}
            </svg>
            
            {services.map((service, index) => (
                <div key={service.number} className={service.position}>
                    <ServiceCard {...service} ref={el => { cardRefs.current[index] = el; }} />
                </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
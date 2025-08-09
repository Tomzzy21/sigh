import React from 'react';
import PolaroidCard from './PolaroidCard';
import { VisionIcon, MissionIcon } from './Icons';

const About: React.FC = () => {
    const vision = "To build a world-class service offering in the electrical engineering sector that will evolve and introduce new technology in the industry.";
    const mission = "To provide engineering services and expertise that enhance customer's plants and facilities at optimum performance and cost of ownership while remaining friendly to the environment.";

  return (
    <section 
      id="about-us" 
      className="py-16 lg:py-20 bg-white overflow-hidden"
      style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, #E2E8F0 1px, transparent 0)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="container mx-auto px-4">
        
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-dark">
            Our Vision & Mission
          </h2>
           <p className="mt-4 text-lg text-text-body">
            Our commitment to innovation and excellence guides every project we undertake.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto min-h-[920px] sm:min-h-[550px]">
            {/* Card 1: Vision */}
            <PolaroidCard
              icon={<VisionIcon className="w-8 h-8 text-primary" />}
              title="Our Vision"
              description={vision}
              containerClassName="w-72 sm:w-80 h-[360px] top-8 left-1/2 -translate-x-1/2 -rotate-[3deg] sm:top-12 sm:left-12 sm:translate-x-0 sm:-rotate-[6deg]"
              pinColor="#A855F7" // purple
            />
            {/* Card 2: Mission */}
            <PolaroidCard
              icon={<MissionIcon className="w-8 h-8 text-primary" />}
              title="Our Mission"
              description={mission}
              containerClassName="w-72 sm:w-80 h-[360px] top-[31rem] left-1/2 -translate-x-1/2 rotate-[2deg] sm:top-24 sm:left-auto sm:right-12 sm:translate-x-0 sm:rotate-[4deg]"
              pinColor="#3B82F6" // blue
            />
        </div>
      </div>
    </section>
  );
};

export default About;
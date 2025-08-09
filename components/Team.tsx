
import React from 'react';
import { UsersIcon } from './Icons';

const teamMembers = [
  {
    name: 'John Doe',
    role: 'CEO & Co-Founder',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Jane Smith',
    role: 'CTO & Co-Founder',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Michael Brown',
    role: 'Chair Marketing Officer',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop',
  },
];

const TeamCard: React.FC<typeof teamMembers[0]> = ({ name, role, imageUrl }) => {
    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden group flex flex-col transition-transform duration-300 hover:-translate-y-2">
            <div className="bg-[#164e31] aspect-square overflow-hidden">
                <img 
                    src={imageUrl} 
                    alt={`Portrait of ${name}`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
            </div>
            <div className="p-5">
                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="font-bold text-lg text-dark">{name}</h3>
                        <p className="text-sm text-text-body">{role}</p>
                    </div>
                    <a href="#" className="flex-shrink-0" aria-label={`Link for ${name}`}>
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary animate-glow group-hover:animate-none transition-colors duration-300 group-hover:bg-dark">
                           <div className="w-4 h-4 bg-dark group-hover:bg-white rounded-sm transition-colors duration-300"></div>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
};

const Team: React.FC = () => {
  return (
    <section id="our-team" className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full mb-4">
            <UsersIcon className="w-5 h-5" />
            <span>Our Team</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-dark">
            Meet The People Behind Cancal
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;
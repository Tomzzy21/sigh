import React from 'react';
import { PushpinIcon } from './Icons';

interface PolaroidCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  containerClassName: string;
  pinColor: string;
}

const PolaroidCard: React.FC<PolaroidCardProps> = ({ icon, title, description, containerClassName, pinColor }) => {
  return (
    <div className={`absolute ${containerClassName}`}>
      <div className="relative h-full">
        <PushpinIcon pinColor={pinColor} className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 w-8 h-8" />
        <div className="bg-white p-4 pt-10 rounded-lg shadow-lg transform-gpu transition-transform hover:scale-105 hover:z-20 duration-300 flex flex-col items-center text-center h-full">
            <div className="mx-auto bg-primary/10 p-3 rounded-full mb-3 shrink-0">
                {icon}
            </div>
            <h4 className="font-semibold text-lg text-dark mb-2 shrink-0">{title}</h4>
            <p className="text-sm text-text-body overflow-y-auto">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default PolaroidCard;
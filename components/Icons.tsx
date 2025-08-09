

import React from 'react';

type IconProps = {
  className?: string;
};

export const LogoIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="24" fill="currentColor"/>
    <circle cx="15" cy="15" r="3" fill="white"/>
    <circle cx="24" cy="12" r="2" fill="white"/>
    <circle cx="33" cy="15" r="3" fill="white"/>
    <circle cx="36" cy="24" r="2" fill="white"/>
    <circle cx="33" cy="33" r="3" fill="white"/>
    <circle cx="24" cy="36" r="2" fill="white"/>
    <circle cx="15" cy="33" r="3" fill="white"/>
    <circle cx="12" cy="24" r="2" fill="white"/>
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
  </svg>
);

export const EnergyIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
  </svg>
);

export const SavingsIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.826-1.106-2.156 0-2.982.553-.414 1.282-.622 2.003-.622m0 0c.045 0 .089.006.134.018M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z" />
  </svg>
);

export const CarbonFootprintIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0-9-9c0 1.488.455 2.87.9 4.085M12 21a8.949 8.949 0 0 0 5.46-1.874M12 21c-1.488 0-2.87-.455-4.085-.9m5.46-1.874 1.415-1.414m-1.415 1.414L15 22.5M12 3v12m0 0-3-3m3 3 3-3" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 0 1 9 9c0 1.488-.455 2.87-.9 4.085" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.9 16.085A8.949 8.949 0 0 1 3 12a9 9 0 0 1 4.53-7.874" />
  </svg>
);


export const InvestmentIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
  </svg>
);

export const RenewableEnergyIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a.75.75 0 0 0 .75-.75V13.5m0-3V7.125A2.25 2.25 0 0 1 15 5.25V5.25c0-1.242-1.008-2.25-2.25-2.25h-.5A2.25 2.25 0 0 0 10 5.25v1.875m0 0a2.25 2.25 0 0 0 2.25 2.25h.5A2.25 2.25 0 0 0 15 7.125v0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 15.75a3 3 0 0 0 4.5 0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
</svg>
);


export const BillSavingsIcon: React.FC<IconProps> = ({ className }) => (
 <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
  <path strokeLinecap="round" strokeLinejoin="round" d="M9 14.25l6-6m-5.175 9.35a.375.375 0 0 1-.53 0L3 13.5l6.825-6.825a.375.375 0 0 1 .53 0l5.175 5.175-5.175 5.175Z" />
  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 8.25a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75a.75.75 0 0 1-.75-.75V9a.75.75 0 0 1 .75-.75Zm5.25 5.25a.75.75 0 0 1 .75.75v.01a.75.75 0 0 1-.75.75a.75.75 0 0 1-.75-.75v-.01a.75.75 0 0 1 .75-.75Z" />
  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
</svg>
);

export const MenuIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

export const PushpinIcon: React.FC<{ className?: string; pinColor?: string }> = ({ className, pinColor = '#EF4444' }) => {
  const uniqueId = React.useId();
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" overflow="visible">
      <defs>
        <radialGradient id={`grad-${uniqueId}`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="0.5" />
          <stop offset="100%" stopColor={pinColor} />
        </radialGradient>
        <filter id={`shadow-${uniqueId}`} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#000" floodOpacity="0.2" />
        </filter>
      </defs>
      
      {/* Pin needle drawn first to be behind */}
      <path d="M12 18 V 24" stroke="#A9A9A9" strokeWidth="2" strokeLinecap="round" />

      <g filter={`url(#shadow-${uniqueId})`}>
        {/* Pin head */}
        <circle cx="12" cy="10" r="8" fill={pinColor} />
        <circle cx="12" cy="10" r="8" fill={`url(#grad-${uniqueId})`} />
      </g>
    </svg>
  );
};


type PinBaseProps = {
  className?: string;
  gradientId: string;
  startColor: string;
  endColor: string;
  children?: React.ReactNode;
};

const PinBase: React.FC<PinBaseProps> = ({ className, gradientId, startColor, endColor, children }) => (
  <div className={`relative ${className}`}>
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <defs>
        <radialGradient id={`${gradientId}-grad`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="100%" stopColor={startColor} />
        </radialGradient>
        <filter id={`${gradientId}-shadow`} x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="2" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.2" />
        </filter>
      </defs>
      <circle cx="20" cy="20" r="12" fill={endColor} />
      <circle cx="20" cy="20" r="12" fill={`url(#${gradientId}-grad)`} filter={`url(#${gradientId}-shadow)`}/>
      {children && (
        <g transform="translate(10 10) scale(0.4)">
           <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
             {children}
           </svg>
        </g>
      )}
    </svg>
  </div>
);

export const FeaturePin01Icon: React.FC<IconProps> = ({ className }) => {
  const uniqueId = React.useId();
  return (
    <PinBase className={className} gradientId={uniqueId} startColor="#A78BFA" endColor="#6D28D9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 01-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 013.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 013.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 01-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.5 21.75l-.398-1.178a3.375 3.375 0 00-2.456-2.456L12.5 18l1.178-.398a3.375 3.375 0 002.456-2.456L16.5 14.25l.398 1.178a3.375 3.375 0 002.456 2.456L20.5 18l-1.178.398a3.375 3.375 0 00-2.424 2.424z" />
    </PinBase>
  );
};

export const FeaturePin02Icon: React.FC<IconProps> = ({ className }) => {
  const uniqueId = React.useId();
  return (
    <PinBase className={className} gradientId={uniqueId} startColor="#F472B6" endColor="#DB2777">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </PinBase>
  );
};

export const FeaturePin03Icon: React.FC<IconProps> = ({ className }) => {
  const uniqueId = React.useId();
  return (
    <PinBase className={className} gradientId={uniqueId} startColor="#A78BFA" endColor="#6D28D9">
       <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v.01a6 6 0 01-5.84-7.38l5.84-8.76 5.84 8.76z" />
       <path strokeLinecap="round" strokeLinejoin="round" d="M12 15.75a3.75 3.75 0 01-3.75-3.75V9.75a3.75 3.75 0 017.5 0v2.25a3.75 3.75 0 01-3.75 3.75z" />
    </PinBase>
  );
};

export const FeaturePin04Icon: React.FC<IconProps> = ({ className }) => {
  const uniqueId = React.useId();
  return (
    <PinBase className={className} gradientId={uniqueId} startColor="#F472B6" endColor="#DB2777">
       <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
    </PinBase>
  );
};

export const VisionIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 10.224 6.22 6 12 6s8.577 4.224 9.964 5.683c.12.142.12.354 0 .496C20.577 13.776 17.78 18 12 18s-8.577-4.224-9.964-5.683a1.012 1.012 0 0 1 0-.639Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);


export const MissionIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 11.25h6m-6 4.5h6M6.75 21v-2.25a2.25 2.25 0 0 1 2.25-2.25h3a2.25 2.25 0 0 1 2.25 2.25V21" />
    </svg>
);

export const ArrowUpRightIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
);

export const ArrowUpIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5" />
  </svg>
);

export const ArrowDownIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
  </svg>
);

export const ShieldCheckIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.956 11.956 0 0112 3c2.35 0 4.54.606 6.444 1.666m-12.888 0A11.956 11.956 0 0112 3c-2.35 0-4.54.606-6.444-1.666m12.888 0A11.953 11.953 0 0118.75 6c.094.41.168.828.232 1.25m-15.032 0c.064-.422.138-.84.232-1.25C4.264 4.973 5.432 4.14 6.75 3.666m10.5 0c1.318.474 2.486 1.307 3.284 2.284m-12.888 0c.798-.977 1.966-1.81 3.284-2.284m4.536 13.316a11.953 11.953 0 01-4.536 2.543A11.953 11.953 0 0112 21c-2.35 0-4.54-.606-6.444-1.666m12.888 0A11.953 11.953 0 0012 21c-2.35 0-4.54-.606-6.444-1.666" />
  </svg>
);

export const FacebookIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.525c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 8.118c-2.147 0-3.882 1.735-3.882 3.882s1.735 3.882 3.882 3.882 3.882-1.735 3.882-3.882-1.735-3.882-3.882-3.882zM12 14.132c-1.196 0-2.162-.966-2.162-2.162s.966-2.162 2.162-2.162 2.162.966 2.162 2.162-.966 2.162-2.162 2.162zM16.802 6.116a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z" clipRule="evenodd" />
  </svg>
);

export const TwitterIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25zM17.5 19.5h1.5l-8.25-17h-1.5l8.25 17z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.25 6.5 1.75 1.75 0 016.5 8.25zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93-.82 0-1.62.46-1.62 1.93V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.38.96 3.38 4.02z" />
  </svg>
);

export const LocationMarkerIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.211-.998-.58-1.35l-3.952-3.952a1.125 1.125 0 00-1.591 0L14.25 10.5l-4.5-4.5 1.58-1.58a1.125 1.125 0 000-1.591L7.328 1.42a2.25 2.25 0 00-1.35-.58H4.5a2.25 2.25 0 00-2.25 2.25Z" />
    </svg>
);

export const MailIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);

export const UsersIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-2.458c-1.294-1.295-3.176-1.85-5.154-1.85H12M9 14.25a3 3 0 100-6 3 3 0 000 6z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5c-2.123 0-4.053-.873-5.462-2.286a9.337 9.337 0 014.121-2.458c1.978 0 3.86.555 5.154 1.85M18.75 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const SocialLinkIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="12" fill="#BEF264"/>
    <path d="M15 25L25 15" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 15H25V21" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
import React from 'react';

const WavyBackground: React.FC = () => (
    <div className="absolute inset-0 overflow-hidden z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="wavy" patternUnits="userSpaceOnUse" width="80" height="80" patternTransform="rotate(45)">
                    <path d="M 0 40 Q 20 0, 40 40 T 80 40" stroke="#2E7D54" strokeWidth="1" fill="none"/>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#wavy)"/>
        </svg>
    </div>
);

export default WavyBackground;
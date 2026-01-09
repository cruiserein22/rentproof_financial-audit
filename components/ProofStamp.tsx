import React from 'react';

interface Props {
  onClick: () => void;
}

const ProofStamp: React.FC<Props> = ({ onClick }) => {
  return (
    <div className="absolute right-0 md:right-4 top-24 md:top-20 z-50 pointer-events-none perspective-1000">
        {/* The SVG Filter definition must be present in the DOM for the effect to work */}
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
            <defs>
                <filter id="ink-bleed" x="-20%" y="-20%" width="140%" height="140%">
                    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" xChannelSelector="R" yChannelSelector="G" />
                    <feGaussianBlur stdDeviation="0.5" result="blur" />
                    <feComposite operator="in" in="SourceGraphic" in2="blur" result="composite" />
                </filter>
                <filter id="rough-paper">
                    <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="5" result="noise"/>
                    <feDiffuseLighting in="noise" lightingColor="white" surfaceScale="2">
                        <feDistantLight azimuth="45" elevation="60" />
                    </feDiffuseLighting>
                </filter>
            </defs>
        </svg>

        <button 
            onClick={onClick}
            className="
                group pointer-events-auto cursor-pointer focus:outline-none 
                transform origin-top-right animate-stamp-slam
                transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                hover:scale-[3] hover:z-[100] hover:drop-shadow-2xl
                active:scale-[2.8]
            "
            aria-label="See the proof"
            title="View verified evidence"
        >
            <div className="relative w-48 h-24 md:w-56 md:h-28">
                
                {/* Visual Container */}
                <div className="absolute inset-0 flex items-center justify-center p-2">
                    
                    {/* SVG Graphic representing the ink stamp */}
                    <svg 
                        viewBox="0 0 300 130" 
                        className="w-full h-full text-red-700 dark:text-red-600 drop-shadow-sm transition-colors duration-300 group-hover:text-red-600 dark:group-hover:text-red-500"
                        style={{ filter: 'url(#ink-bleed)' }}
                    >
                        {/* Outer Border with gaps */}
                        <path 
                            d="M10,10 L290,10 L290,120 L10,120 Z" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="5" 
                            strokeDasharray="200, 10, 50, 5, 20"
                            strokeLinecap="square"
                        />
                        
                        {/* Inner Border */}
                        <rect 
                            x="20" y="20" width="260" height="90" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            opacity="0.8"
                        />

                        {/* Top Label */}
                        <text 
                            x="150" y="45" 
                            textAnchor="middle" 
                            fill="currentColor" 
                            fontFamily="Impact, sans-serif" 
                            fontSize="16" 
                            letterSpacing="2"
                            opacity="0.9"
                        >
                            FINANCIAL AUDIT
                        </text>

                        {/* Main Text */}
                        <text 
                            x="150" y="85" 
                            textAnchor="middle" 
                            fill="currentColor" 
                            fontFamily="Impact, sans-serif" 
                            fontSize="32" 
                            letterSpacing="1"
                            fontWeight="bold"
                        >
                            SEE THE DAMN PROOF
                        </text>

                        {/* Bottom Label/Date */}
                        <text 
                            x="150" y="105" 
                            textAnchor="middle" 
                            fill="currentColor" 
                            fontFamily="monospace" 
                            fontSize="12" 
                            opacity="0.7"
                            fontWeight="bold"
                        >
                            VERIFIED: 2023-2025
                        </text>
                    </svg>
                </div>

                {/* Interaction Overlay - Subtle "Wet Ink" shine on hover */}
                <div className="absolute inset-0 bg-red-500 mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-lg mask-image-grunge"></div>
            </div>
        </button>
    </div>
  );
};

export default ProofStamp;
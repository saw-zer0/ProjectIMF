import React from 'react'

export function WavyBorder() {
  return (
    (<div className="absolute inset-0 pointer-events-none">
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100">
        <path
          d="M0,0 C20,-5 35,5 50,0 C65,-5 80,5 100,0 L100,100 L0,100 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className="text-primary animate-wave" />
      </svg>
    </div>)
  );
}


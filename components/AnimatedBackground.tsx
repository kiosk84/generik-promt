
import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-[#0d1117]">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/30 via-purple-900/10 to-transparent animate-[spin_20s_linear_infinite_reverse]"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-pink-900/30 via-blue-900/10 to-transparent animate-[spin_25s_linear_infinite]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.03)_1px,_transparent_1px)] [background-size:20px_20px]"></div>
    </div>
  );
};

export default AnimatedBackground;

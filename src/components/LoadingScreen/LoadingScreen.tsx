import React, { useEffect, useState } from 'react';

export interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    // Show monogram first, then text, then exit
    const textTimer = setTimeout(() => {
      setTextVisible(true);
    }, 600);

    const fadeTimer = setTimeout(() => {
      setVisible(false);
    }, 2000);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2400); // Wait for transition-opacity to finish (duration-300)

    return () => {
      clearTimeout(textTimer);
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      id="loading-screen"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-deep transition-opacity duration-500 ease-in-out ${
        visible && textVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Glow Blob */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-lavender-soft/10 blur-[80px] pointer-events-none" />

      {/* Monogram Box */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="flex items-center justify-center w-24 h-24 rounded-2xl bg-navy-surface border border-white-off/10 glow-lavender mb-6 transform transition-transform duration-700 ease-out hover:scale-105">
          <span className="text-4xl font-sora font-extrabold tracking-widest text-gradient-amber">
            SS
          </span>
        </div>

        {/* Text Tagline */}
        <div className="overflow-hidden h-8">
          <p
            className={`font-jakarta text-sm tracking-[0.25em] text-gray-muted uppercase transition-all duration-700 ease-out ${
              textVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
            }`}
          >
            Sanket Sharma
          </p>
        </div>
      </div>
    </div>
  );
};
export default LoadingScreen;

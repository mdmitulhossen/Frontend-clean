'use client';

import Image from 'next/image';


export default function SplashScreen() {

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-600`}
      style={{
        background: 'linear-gradient(135deg, #30080F 0%, #1a0508 50%, #0a0203 100%)'
      }}
    >
      <div className="relative">
        {/* Animated rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full animate-ping" style={{ border: '4px solid rgba(244, 63, 94, 0.2)' }}></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 rounded-full animate-pulse" style={{ border: '4px solid rgba(244, 63, 94, 0.1)' }}></div>
        </div>

        {/* Logo container */}
        <div className="relative z-10 flex flex-col items-center space-y-8">
          {/* Shoe Logo */}
          <div className="transform hover:scale-110 transition-transform duration-300">
            <Image src="/logo.svg" alt="Shoe Logo" width={200} height={200} />
          </div>

          {/* Brand name */}
          <div className="text-center space-y-3">
            <h1 className="text-6xl font-bold text-white tracking-wider animate-pulse">
              CADENCE
            </h1>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-rose-500 to-transparent"></div>
              <p className="text-rose-100 text-lg tracking-widest uppercase font-light">
                Find Your Stride
              </p>
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-rose-500 to-transparent"></div>
            </div>
          </div>

          {/* Loading indicator */}
          <div className="flex space-x-2 mt-8">
            <div className="w-3 h-3 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-2 h-2 bg-rose-400 rounded-full animate-ping" style={{ animationDelay: '0ms' }}></div>
          <div className="absolute top-40 right-32 w-1 h-1 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '500ms' }}></div>
          <div className="absolute bottom-32 left-40 w-1.5 h-1.5 bg-pink-400 rounded-full animate-ping" style={{ animationDelay: '1000ms' }}></div>
          <div className="absolute bottom-20 right-20 w-2 h-2 bg-rose-300 rounded-full animate-ping" style={{ animationDelay: '1500ms' }}></div>
        </div>
      </div>
    </div>
  );
}

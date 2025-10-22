'use client';

import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('about');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [totalImages, setTotalImages] = useState(15);

  const imagesPerView = 3; // Number of images to show at once

  const handleAddImage = () => {
    setTotalImages((prev) => prev + 1);
  };

  const nextImage = () => {
    if (isSliding) return;
    setIsSliding(true);
    setSlideDirection('left');
    setTimeout(() => {
      setCurrentImageIndex((prev) => (prev + 1) % totalImages);
      setIsSliding(false);
      setSlideDirection(null);
    }, 500);
  };

  const prevImage = () => {
    if (isSliding) return;
    setIsSliding(true);
    setSlideDirection('right');
    setTimeout(() => {
      setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
      setIsSliding(false);
      setSlideDirection(null);
    }, 500);
  };

  const visibleImages = Array.from(
    { length: imagesPerView },
    (_, i) => (currentImageIndex + i) % totalImages
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a1a] via-[#1f1f1f] to-[#141414]">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Half - Empty */}
        <div className="hidden lg:block lg:w-1/2"></div>

        {/* Right Half - Widgets */}
        <div className="w-full lg:w-1/2 p-4 sm:p-8 lg:p-12 flex flex-col gap-6 lg:gap-8 justify-center items-center">
          {/* About Me Widget */}
          <div className="w-full max-w-3xl bg-[#363C43] rounded-[18px] shadow-[5px_5px_20px_rgba(0,0,0,0.5)] p-4 sm:p-6">
            {/* Question Mark Icon */}
            <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#4A4E54] flex items-center justify-center flex-shrink-0 shadow-inner">
                <span className="text-[#A3ADB2] text-lg sm:text-xl font-bold">?</span>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 w-full sm:flex-1 bg-[#171717] rounded-[20px] p-1.5">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`px-3 sm:px-7 py-2.5 sm:py-3.5 rounded-[18px] text-xs sm:text-base font-semibold transition-all flex-1 ${
                    activeTab === 'about'
                      ? 'bg-[#28292F] text-white shadow-[8px_8px_15px_rgba(0,0,0,0.4),-3px_-3px_10px_rgba(255,255,255,0.05)]'
                      : 'bg-transparent text-[#A3ADB2] hover:text-white'
                  }`}
                >
                  About Me
                </button>
                <button
                  onClick={() => setActiveTab('experiences')}
                  className={`px-3 sm:px-7 py-2.5 sm:py-3.5 rounded-[18px] text-xs sm:text-base font-semibold transition-all flex-1 ${
                    activeTab === 'experiences'
                      ? 'bg-[#28292F] text-white shadow-[8px_8px_15px_rgba(0,0,0,0.4),-3px_-3px_10px_rgba(255,255,255,0.05)]'
                      : 'bg-transparent text-[#A3ADB2] hover:text-white'
                  }`}
                >
                  Experiences
                </button>
                <button
                  onClick={() => setActiveTab('recommended')}
                  className={`px-3 sm:px-7 py-2.5 sm:py-3.5 rounded-[18px] text-xs sm:text-base font-semibold transition-all flex-1 ${
                    activeTab === 'recommended'
                      ? 'bg-[#28292F] text-white shadow-[8px_8px_15px_rgba(0,0,0,0.4),-3px_-3px_10px_rgba(255,255,255,0.05)]'
                      : 'bg-transparent text-[#A3ADB2] hover:text-white'
                  }`}
                >
                  Recommended
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="mt-4 px-2 sm:ml-16">
              <div className="h-36 sm:h-44 overflow-y-auto pr-4 custom-scrollbar">
                {activeTab === 'about' && (
                  <p className="text-[#969696] leading-7 text-base">
                    Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.
                    <br /><br />
                    I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...
                  </p>
                )}
                {activeTab === 'experiences' && (
                  <p className="text-[#969696] leading-7 text-base">
                    My professional journey spans over a decade in sales and customer relations. I've worked with Fortune 500 companies and startups alike, helping them scale their operations and achieve their business goals.
                  </p>
                )}
                {activeTab === 'recommended' && (
                  <p className="text-[#969696] leading-7 text-base">
                    I highly recommend checking out our latest product features and success stories from clients who have transformed their business with our solutions. Feel free to reach out for personalized recommendations!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#4A4E54] to-transparent opacity-30 rounded-full"></div>

          {/* Gallery Widget */}
          <div className="w-full max-w-3xl bg-[#363C43] rounded-[18px] shadow-[5px_5px_20px_rgba(0,0,0,0.5)] p-4 sm:p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#4A4E54] flex items-center justify-center shadow-inner">
                  <span className="text-[#A3ADB2] text-lg sm:text-xl font-bold">?</span>
                </div>
                <button className="px-6 sm:px-10 py-3 sm:py-4 rounded-[18px] bg-[#171717] text-white text-base sm:text-lg font-semibold shadow-[8px_8px_15px_rgba(0,0,0,0.4),-3px_-3px_10px_rgba(255,255,255,0.05)]">
                  Gallery
                </button>
              </div>

              <div className="flex items-center gap-4 sm:gap-10 w-full sm:w-auto justify-between sm:justify-end">
                <button
                  onClick={handleAddImage}
                  className="px-4 sm:px-8 py-2.5 sm:py-4 rounded-full bg-[#FFFFFF]/10 text-white text-xs sm:text-sm font-semibold shadow-[4px_5px_30px_5px_#101213,inset_0_0_10px_rgba(255,255,255,0.1)] hover:bg-[#FFFFFF]/20 transition-colors flex items-center gap-2 backdrop-blur-sm"
                >
                  <span className="text-xl sm:text-2xl font-light">+</span> <span className="hidden sm:inline">ADD IMAGE</span><span className="sm:hidden">ADD</span>
                </button>

                {/* Navigation Arrows */}
                <div className="flex gap-2 sm:gap-4">
                  <button
                    onClick={prevImage}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#303439] to-[#161718] flex items-center justify-center hover:from-[#3a3e43] hover:to-[#1f2022] transition-all shadow-[4px_5px_30px_5px_#101213,inset_0_-5px_10px_rgba(0,0,0,0.5),inset_0_5px_10px_rgba(255,255,255,0.05)]"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#6F787C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextImage}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#303439] to-[#161718] flex items-center justify-center hover:from-[#3a3e43] hover:to-[#1f2022] transition-all shadow-[4px_5px_30px_5px_#101213,inset_0_-5px_10px_rgba(0,0,0,0.5),inset_0_5px_10px_rgba(255,255,255,0.05)]"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#6F787C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Image Carousel */}
            <div className="relative overflow-hidden">
              <div className={`flex gap-5 px-1 transition-transform duration-500 ease-out carousel-container ${slideDirection === 'left' ? 'slide-left' : slideDirection === 'right' ? 'slide-right' : ''}`}>
                {/* Render extra images for smooth sliding */}
                {slideDirection === 'right' && (
                  <div className="aspect-square rounded-[24px] overflow-hidden bg-gradient-to-br from-[#6b6f76] to-[#3e4248] shadow-[0_4px_10px_rgba(0,0,0,0.3)] grayscale flex-shrink-0 gallery-image">
                    <div className="w-full h-full relative bg-gradient-to-br from-[#989ca3] via-[#6b6f76] to-[#52565c]">
                      <div className="absolute inset-0">
                        <svg viewBox="0 0 200 200" className="w-full h-full" preserveAspectRatio="none">
                          {[...Array(12)].map((_, i) => (
                            <path key={i} d={`M${i * 20 - 50} 0 L${i * 20 + 150} 200 L${i * 20 + 130} 200 L${i * 20 - 70} 0 Z`} fill={i % 2 === 0 ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.05)'} />
                          ))}
                          <path d="M0 140 Q50 120 100 140 T200 140 L200 200 L0 200 Z" fill="rgba(0,0,0,0.15)" />
                          <path d="M0 160 Q50 145 100 160 T200 160 L200 200 L0 200 Z" fill="rgba(0,0,0,0.2)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}

                {visibleImages.map((imageIndex, displayIndex) => (
                  <div
                    key={`${imageIndex}`}
                    className="aspect-square rounded-[24px] overflow-hidden bg-gradient-to-br from-[#6b6f76] to-[#3e4248] shadow-[0_4px_10px_rgba(0,0,0,0.3)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.6)] transition-all duration-500 grayscale hover:grayscale-0 group cursor-pointer hover:scale-[1.15] hover:rotate-[-8deg] hover:z-10 flex-shrink-0 gallery-image relative"
                  >
                  <div className="w-full h-full relative bg-gradient-to-br from-[#989ca3] via-[#6b6f76] to-[#52565c] group-hover:from-[#7dd3fc] group-hover:via-[#60a5fa] group-hover:to-[#3b82f6] transition-all duration-300">
                    {/* Abstract wave/stripe pattern */}
                    <div className="absolute inset-0">
                      <svg viewBox="0 0 200 200" className="w-full h-full" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id={`grad-${imageIndex}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{ stopColor: '#989ca3', stopOpacity: 1 }} />
                            <stop offset="50%" style={{ stopColor: '#6b6f76', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#4a4e54', stopOpacity: 1 }} />
                          </linearGradient>
                        </defs>
                        {/* Diagonal stripes */}
                        {[...Array(12)].map((_, i) => (
                          <path
                            key={i}
                            d={`M${i * 20 - 50} 0 L${i * 20 + 150} 200 L${i * 20 + 130} 200 L${i * 20 - 70} 0 Z`}
                            fill={i % 2 === 0 ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.05)'}
                          />
                        ))}
                        {/* Bottom wave overlay */}
                        <path
                          d="M0 140 Q50 120 100 140 T200 140 L200 200 L0 200 Z"
                          fill="rgba(0,0,0,0.15)"
                        />
                        <path
                          d="M0 160 Q50 145 100 160 T200 160 L200 200 L0 200 Z"
                          fill="rgba(0,0,0,0.2)"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}

                {/* Extra image for left sliding */}
                {slideDirection === 'left' && (
                  <div className="aspect-square rounded-[24px] overflow-hidden bg-gradient-to-br from-[#6b6f76] to-[#3e4248] shadow-[0_4px_10px_rgba(0,0,0,0.3)] grayscale flex-shrink-0 gallery-image">
                    <div className="w-full h-full relative bg-gradient-to-br from-[#989ca3] via-[#6b6f76] to-[#52565c]">
                      <div className="absolute inset-0">
                        <svg viewBox="0 0 200 200" className="w-full h-full" preserveAspectRatio="none">
                          {[...Array(12)].map((_, i) => (
                            <path key={i} d={`M${i * 20 - 50} 0 L${i * 20 + 150} 200 L${i * 20 + 130} 200 L${i * 20 - 70} 0 Z`} fill={i % 2 === 0 ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.05)'} />
                          ))}
                          <path d="M0 140 Q50 120 100 140 T200 140 L200 200 L0 200 Z" fill="rgba(0,0,0,0.15)" />
                          <path d="M0 160 Q50 145 100 160 T200 160 L200 200 L0 200 Z" fill="rgba(0,0,0,0.2)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

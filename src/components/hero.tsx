"use client";

import React, { useState, useEffect } from 'react';

interface Slide {
  id: number;
  image: string;
  title: string;
  description: string;
  buttonText: string;
}

export function Hero() {
  const slides: Slide[] = [
    {
      id: 1,
      image: "https://res.cloudinary.com/do7jyitxi/image/upload/v1783945941/12a6b7437d49a578e4eeb96193802f77_1783945809525edit_ctfc00.jpg",
      title: "DUST AND WATERPROOF",
      description: "Discover our latest collection of premium products. Shop the best deals with exclusive discounts.",
      buttonText: "Shop Speakers"
    },
    {
      id: 2,
      image: "https://res.cloudinary.com/do7jyitxi/image/upload/v1783945941/820bae1a69270b1c68bd797961f04768_1783945838315edit_ohueqc.jpg",
      title: "PREMIUM SOUND QUALITY",
      description: "Experience crystal clear audio with our advanced engineering and deep bass technology.",
      buttonText: "Shop Now"
    },
    {
      id: 3,
      image: "https://res.cloudinary.com/do7jyitxi/image/upload/v1783945941/Screenshot_2026-07-13-20-27-37-154_com.pinterest_1783945890068edit_xlcek9.jpg",
      title: "BUILT FOR ADVENTURE",
      description: "Take your music anywhere. Rugged design meets aesthetic elegance.",
      buttonText: "Explore More"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const prevSlide = (): void => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = (): void => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToSlide = (slideIndex: number): void => {
    setCurrentIndex(slideIndex);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [currentIndex]);

  return (
    // Энд bg-white болгож өөрчлөв. Мөн p-4 ашиглан бүх талаас нь зай авсан.
    <section className="relative w-full h-[55vh] min-h-[340px] sm:min-h-[400px] bg-white p-2 sm:p-4 select-none overflow-hidden">
      
      {/* Слайдерын контейнер: rounded-2xl-ээр буланг дугуйлсан */}
      <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-sm">
        <div 
          className="w-full h-full bg-center bg-cover duration-700 ease-in-out"
          style={{ backgroundImage: `url(${slides[currentIndex].image})` }}
        />
        <div className="absolute inset-0 bg-black/30" />

        <div className="absolute inset-0 flex items-end justify-between p-4 sm:p-8 md:p-16 max-w-7xl mx-auto pb-16 sm:pb-24">
          <div className="max-w-2xl text-white">
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold tracking-wide uppercase mb-2 sm:mb-4 drop-shadow-lg">
              {slides[currentIndex].title}
            </h1>
            <p className="text-sm md:text-base text-gray-200 mb-6 drop-shadow-md max-w-xl">
              {slides[currentIndex].description}
            </p>
          </div>

          <div className="mb-4">
            <a
              href="#"
              className="inline-block bg-white text-black text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-gray-200 transition-all shadow-lg transform hover:scale-105"
            >
              {slides[currentIndex].buttonText}
            </a>
          </div>
        </div>
      </div>

      {/* Өмнөх рүү шилжих сум */}
      <button 
        onClick={prevSlide}
        className="absolute bottom-8 left-8 md:left-16 text-white/70 hover:text-white transition-colors cursor-pointer z-10"
        aria-label="Previous slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
      </button>

      {/* Дараагийнх руу шилжих сум */}
      <button 
        onClick={nextSlide}
        className="absolute bottom-8 right-8 md:right-16 text-white/70 hover:text-white transition-colors cursor-pointer z-10"
        aria-label="Next slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </button>

      {/* Доод талын 3 ширхэг цэг */}
      <div className="absolute bottom-11 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(slideIndex)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              currentIndex === slideIndex ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${slideIndex + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
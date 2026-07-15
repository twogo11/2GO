"use client";

import React, { useEffect, useRef } from 'react';

const MOBILE_IMAGE = "https://res.cloudinary.com/do7jyitxi/image/upload/v1784045105/lv_0_20260715000411_ghedet.jpg";
const DESKTOP_IMAGE = "https://res.cloudinary.com/do7jyitxi/image/upload/v1784045105/lv_0_20260715000208_rmnlej.jpg";

export function ImageShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far the section is in view (0 to 1)
      const visibleStart = Math.max(0, rect.top);
      const visibleEnd = Math.min(windowHeight, rect.bottom);
      const visibleHeight = visibleEnd - visibleStart;
      const progress = Math.max(0, Math.min(1, visibleHeight / windowHeight));
      
      // Parallax effect on image container
      const imageContainer = content.querySelector('.image-parallax') as HTMLElement;
      if (imageContainer) {
        const scrollProgress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)));
        imageContainer.style.transform = `scale(${1 + (1 - progress) * 0.05})`;
      }

      // Fade-in effect for text
      const textElements = content.querySelectorAll('.scroll-fade');
      textElements.forEach((el, i) => {
        const elementRect = el.getBoundingClientRect();
        const elementMid = elementRect.top + elementRect.height / 2;
        const isVisible = elementMid < windowHeight * 0.85 && elementRect.bottom > 0;
        if (isVisible) {
          (el as HTMLElement).style.opacity = '1';
          (el as HTMLElement).style.transform = 'translateY(0)';
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white py-16 md:py-24 overflow-hidden">
      <div ref={contentRef} className="container mx-auto px-6 max-w-6xl">
        {/* Text Content */}
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <h2 className="scroll-fade text-3xl md:text-5xl font-bold tracking-tight text-gray-900 transition-all duration-700"
              style={{ opacity: 0, transform: 'translateY(30px)' }}>
            Төгс дуугаралтыг мэдэр
          </h2>
          <p className="scroll-fade text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed transition-all duration-700 delay-200"
             style={{ opacity: 0, transform: 'translateY(30px)' }}>
            Ямагт ер бусын, гойд онцгойг эрэлхийлэгчдэд зориулан бүтээв. Хамгийн цэвэр, тунгалаг дуугаралтыг цогцлоохын тулд деталь бүрийг нарийн уран хийцээр урлав.
          </p>
        </div>

        {/* Responsive Image - changes based on device */}
        <div className="image-parallax relative rounded-2xl overflow-hidden shadow-xl transition-transform duration-100 ease-out">
          {/* Mobile image (default) */}
          <img
            src={MOBILE_IMAGE}
            alt="Premium Audio Experience"
            className="w-full h-auto object-cover md:hidden block"
          />
          {/* Desktop image */}
          <img
            src={DESKTOP_IMAGE}
            alt="Premium Audio Experience"
            className="w-full h-auto object-cover hidden md:block"
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 md:mt-20">
          {[
            { title: 'Болор мэт тунгалаг', desc: 'Нот бүрийг гайхалтай нарийн, гүн чанартайгаар амилуулж, яг л дэргэдээс нь сонсож буй мэт бодит мэдрэмжийг бэлэглэнэ.' },
            { title: 'Дээд зэрэглэлийн хийц', desc: 'Цаг хугацааны сорилтыг давах бат бөх чанар, хэзээ ч хуучрашгүй эрхэмсэг хэв маягийг цогцлоосон дээд зэргийн материалаар урлав.' },
            { title: 'Утасгүй эрх чөлөө', desc: 'Ямар ч саадгүй, тасралтгүй сонсох дээд зэргийн тав тухыг хамгийн сүүлийн үеийн дэвшилтэт утасгүй технологиор шийджээ.' },
          ].map((feature, i) => (
            <div
              key={i}
              className="scroll-fade group text-center p-6 rounded-xl hover:bg-gray-50 transition-all duration-500"
              style={{ 
                opacity: 0, 
                transform: 'translateY(40px)',
                transitionDelay: `${i * 150}ms`,
                transitionDuration: '700ms'
              }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-black flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  {i === 0 ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
                  ) : i === 1 ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.592-5.591 14.66-5.591 20.252 0" />
                  )}
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
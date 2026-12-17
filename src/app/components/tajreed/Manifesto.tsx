import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useCms } from '@/imports/CmsContext';

const phrases = [
  { text: "FREEDOM OF EXPRESSION", lang: "en", direction: -1, speed: 1.2 }, // Reduced speed multipliers
  { text: "حرية التعبير", lang: "ar", direction: 1, speed: 1.5 },
  { text: "ART BEYOND LABELS", lang: "en", direction: -1, speed: 1 },
  { text: "فنون بلا تصنيف", lang: "ar", direction: 1, speed: 2 },
  { text: "ESSENCE OVER SURFACE", lang: "en", direction: -1, speed: 1.5 },
  { text: "الجوهر أولاً", lang: "ar", direction: 1, speed: 2 },
  { text: "INDIVIDUALITY INSIDE UNITY", lang: "en", direction: -1, speed: 1.2 },
  { text: "وحدة في التنوع", lang: "ar", direction: 1, speed: 1.5 },
];

export const Manifesto = () => {
  const { homePage } = useCms();
  const manifestoData = homePage?.manifesto;
  const cmsPhrases = manifestoData?.phrases;
  const displayPhrases = Array.isArray(cmsPhrases) && cmsPhrases.length
    ? cmsPhrases.map((phrase: any, index: number) => ({
        text: phrase.text,
        lang: phrase.lang || (index % 2 ? 'ar' : 'en'),
        direction: phrase.direction || (index % 2 ? 1 : -1),
        speed: phrase.speed || 1.2,
      }))
    : phrases;
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Rotated background strip for visual bleeding
  const bgRotation = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <motion.div ref={containerRef} style={{ position: 'relative' }} className="relative min-h-[70vh] w-full overflow-hidden bg-[#050505] py-20 md:min-h-[175vh]">
      
      {/* Visual Bleed Background */}
      <motion.div 
        style={{ rotate: bgRotation }}
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#050505] via-[#111] to-[#050505] opacity-50 will-change-transform"
      />

      <div className="absolute top-10 left-10 md:left-20 z-10">
          <h3 className="font-['Syne'] text-sm md:text-base uppercase tracking-widest text-[#9DCA59]">{manifestoData?.title || "Why Abstraction | Tajreed"}</h3>
      </div>

      <div className="flex flex-col justify-center space-y-12 md:space-y-20 px-4 py-40">
        {displayPhrases.map((phrase, index) => (
          <ScrollingPhrase key={index} data={phrase} index={index} containerProgress={scrollYProgress} />
        ))}
      </div>
      
      {/* Ink Bleed Decor - Floating freely */}
      <motion.div 
        style={{ 
            y: useTransform(scrollYProgress, [0, 1], [-200, 200]),
            rotate: useTransform(scrollYProgress, [0, 1], [0, 180])
        }}
        className="absolute left-10 top-1/4 -z-10 w-1/3 opacity-40 md:mix-blend-screen pointer-events-none will-change-transform"
      >
         <img src="https://images.unsplash.com/photo-1580122252289-8eccefa9ce2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGluayUyMGJsZWVkJTIwdGV4dHVyZSUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3Njg5MzgxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080" className="invert filter" alt="Ink" />
      </motion.div>
    </motion.div>
  );
};

const ScrollingPhrase = ({ data, index, containerProgress }: { data: any, index: number, containerProgress: any }) => {
    // Map scroll progress to horizontal movement
    // direction -1 moves left, 1 moves right
    const x = useTransform(
        containerProgress, 
        [0, 1], 
        [data.direction * -60 * data.speed + "%", data.direction * 60 * data.speed + "%"]
    );
    
    // Slight skew based on scroll velocity (simulated via position)
    const skewX = useTransform(containerProgress, [0.3, 0.7], [data.direction * 5, data.direction * -5]);

    return (
        <motion.div
            style={{ x, skewX }}
            className={`flex w-full whitespace-nowrap ${data.lang === 'ar' ? 'justify-end' : 'justify-start'} will-change-transform`}
        >
            <h2 
                className={`
                    font-black uppercase tracking-tighter leading-none
                    ${data.lang === 'ar' ? "font-['Aref_Ruqaa'] text-[#E5E640]" : "font-['Syne'] font-extrabold text-[#F0F0F0]"}
                    hover:text-[#9DCA59] transition-colors duration-300 cursor-default opacity-90 md:mix-blend-difference
                `}
                style={{ fontSize: data.lang === 'ar' ? 'clamp(2rem, 6vw, 5rem)' : 'clamp(1rem, 3vw, 2.5rem)' }}
            >
                {data.text}
            </h2>
        </motion.div>
    )
}

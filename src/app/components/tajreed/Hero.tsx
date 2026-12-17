import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useCms } from '@/imports/CmsContext';
import { getMediaUrl } from '@/imports/cms';

export const Hero = () => {
  const { homePage } = useCms();
  const heroData = homePage?.hero;

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Zoom based movement
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  
  // Diagonal movements (Vertical + Horizontal)
  const yText1 = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const xText1 = useTransform(scrollYProgress, [0, 1], ['0%', '50%']); // Diagonal Down-Right
  
  const yText2 = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const xText2 = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']); // Diagonal Up-Left

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const bgImage = getMediaUrl(heroData?.background_image)
    || "https://images.unsplash.com/photo-1759269834751-16aed31ee3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGdsaXRjaCUyMGFydCUyMG5vaXNlJTIwdGV4dHVyZSUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MXx8fHwxNzY4OTM4MDczfDA&ixlib=rb-4.1.0&q=80&w=1080";

  const titlePart1 = heroData?.title?.split(' ')?.[0] || 'ABSTR';
  const titlePart2 = heroData?.title?.split(' ')?.[1] || 'ACTION';

  return (
    <motion.div ref={containerRef} style={{ position: 'relative' }} className="relative h-[120vh] w-full overflow-hidden bg-[#050505] text-[#F0F0F0]">
      {/* Background Texture with Zoom */}
      <motion.div style={{ scale, rotate }} className="absolute inset-0 opacity-30 mix-blend-screen origin-center will-change-transform">
        <img
          src={bgImage as string}
          alt={heroData?.title || "Texture"}
          className="h-full w-full object-cover grayscale"
        />
      </motion.div>

      {/* Constrained Container for Consistent Layout */}
      <div className="absolute inset-0 mx-auto max-w-[1920px] overflow-hidden">
        {/* Diagonal Moving Elements */}
        <motion.div 
            style={{ y: yText1, x: xText1, opacity }} 
            className="absolute left-[5%] top-[15%] z-10 font-bold leading-none text-white font-['Syne'] will-change-transform"
        >
            <div className="text-6xl leading-[0.9] md:text-7xl lg:text-8xl md:leading-none tracking-tight uppercase">
                {titlePart1}<br className="md:hidden" /><span className="text-[#9DCA59]">{titlePart2}</span>
            </div>
            <div className="mt-4 max-w-lg font-['Cairo'] text-xl md:text-2xl font-light tracking-wide text-white md:mix-blend-difference">
               {heroData?.subtitle || "A collision of art, identity, and creation."}
            </div>
        </motion.div>

        <motion.div 
            style={{ y: yText2, x: xText2, opacity }} 
            className="absolute right-[5%] top-[40%] z-20 leading-none text-[#E5E640] md:mix-blend-exclusion font-['Aref_Ruqaa'] opacity-80 will-change-transform"
        >
            <div className="text-[clamp(6rem,15vw,18rem)]">
                تجــريد
            </div>
        </motion.div>

        <motion.div 
            style={{ opacity }} 
            className="absolute bottom-[25vh] left-10 z-30 flex flex-col md:flex-row gap-8 font-['Cairo'] text-lg md:text-xl font-light tracking-wide md:mix-blend-difference will-change-transform"
        >
            <motion.p 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0, transition: { delay: 0.5 } }} 
                whileHover={{ x: 10, color: "#9DCA59", fontWeight: 700, transition: { delay: 0, duration: 0.2 } }}
                className="border-l-2 border-[#9DCA59] pl-4 whitespace-nowrap cursor-pointer"
            >
                {heroData?.cta_primary?.label || "More than a campaign."}
            </motion.p>
            <motion.p 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0, transition: { delay: 0.8 } }} 
                whileHover={{ x: 10, color: "#E5E640", fontWeight: 700, transition: { delay: 0, duration: 0.2 } }}
                className="border-l-2 border-[#E5E640] pl-4 whitespace-nowrap cursor-pointer"
            >
                {heroData?.cta_secondary?.label || "A collision of creators"}
            </motion.p>
            <motion.p 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0, transition: { delay: 1.1 } }} 
                whileHover={{ x: 10, color: "#E5E640", fontWeight: 700, transition: { delay: 0, duration: 0.2 } }}
                className="border-l-2 border-white pl-4 whitespace-nowrap cursor-pointer"
            >
                {heroData?.tertiary_text || "Disruptive art and untamed imagination."}
            </motion.p>
        </motion.div>
      </div>

      {/* Bleeding Element to next section */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0.5, 1], [100, -100]) }}
        className="absolute bottom-[-10vh] right-[20%] h-[40vh] w-[2px] bg-[#E5E640] will-change-transform" 
      />
    </motion.div>
  );
};

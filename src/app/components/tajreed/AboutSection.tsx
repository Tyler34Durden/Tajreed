import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import tajIntro from '../../../assets/videos/taj-intro.mp4';
import { useCms } from '@/imports/CmsContext';
import { getMediaUrl, richTextToPlainText } from '@/imports/cms';

export const AboutSection = () => {
  const { homePage } = useCms();
  const aboutData = homePage?.about;

  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // 2 Slides total -> move to -50% (show 2nd slide)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  const titleText = aboutData?.title || "More Than A Campaign";
  // Splitting title to mimic the current design of two lines.
  const words = titleText.split(' ');
  const titlePart1 = words.slice(0, 2).join(' ') || "More Than";
  const titlePart2 = words.slice(2).join(' ') || "A Campaign";

  // For rich text, we could use a markdown/html parser, but assuming plain text for now or we map it to existing paragraphs.
  const fallbackBody1 = "Abstraction | Tajreed is where different artistic worlds collide, allowing every creator, every medium, and every perspective to become part of one collective unrestricted imagination..";
  
  const videoSrc = getMediaUrl(aboutData?.video) || tajIntro;
    
  const imageSrc = getMediaUrl(aboutData?.image)
    || "https://images.unsplash.com/photo-1768489002318-84c88f6f128d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleHBlcmltZW50YWwlMjBsaWdodCUyMHRleHR1cmUlMjBibGFjayUyMGFuZCUyMHdoaXRlfGVufDF8fHx8MTc2OTUzNTYzOHww&ixlib=rb-4.1.0&q=80&w=1080";
  const bodyText = richTextToPlainText(aboutData?.body) || fallbackBody1;
  const secondaryBodyText = richTextToPlainText(aboutData?.secondary_body);

  return (
    <section ref={targetRef} className="relative h-[250vh] bg-[#050505] text-[#F0F0F0]">
      <div className="sticky top-0 relative flex h-screen items-center overflow-hidden">
        
        {/* Background Ambience */}
        <motion.div 
            className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 md:mix-blend-soft-light z-0 will-change-transform"
            style={{
                background: 'radial-gradient(circle at 50% 50%, #2a2a2a 0%, #050505 70%)'
            }}
        />

        <motion.div style={{ x }} className="flex w-[200vw] will-change-transform">
          
          {/* Slide 1: The Movement (Hook) */}
          <div className="w-screen h-screen shrink-0 flex items-center justify-center relative z-10 px-[24px] md:px-20 py-[20px] mx-[0px] my-[10px]">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center max-w-7xl w-full">
                
                <div className="order-2 md:order-1">
                    <h2 className="font-['Syne'] text-4xl md:text-7xl font-bold uppercase tracking-tight md:mix-blend-difference mb-8 leading-none">
                      {titlePart1} <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9DCA59] to-[#E5E640]">{titlePart2}</span>
                    </h2>
                    <p className="font-['Cairo'] text-xl md:text-3xl text-white/80 font-light leading-relaxed mb-10 max-w-xl">
                      {bodyText}
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="h-[1px] w-20 bg-[#E5E640]" />
                        <span className="font-['Aref_Ruqaa'] text-xl text-[#E5E640]">تجريد</span>
                    </div>
                </div>

                <div className="order-1 md:order-2 h-[50vh] md:h-[70vh] w-full relative overflow-hidden border-l border-white/20 will-change-transform">
                    <video
                        src={videoSrc as string}
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                        muted
                        loop
                        playsInline
                        autoPlay
                        aria-hidden="true"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
                </div>

             </div>
          </div>

          {/* Slide 2: The Living Gallery (Body) */}
          <div className="w-screen h-screen shrink-0 flex items-center justify-center relative z-10 px-6 md:px-20 bg-[#0A0A0A]">
              <div className="relative w-full max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                  
                  {/* Decorative big text background */}
                  <div className="absolute -top-20 -left-20 text-[20vw] font-['Syne'] font-black text-white/[0.02] pointer-events-none select-none">
                      GALLERY
                  </div>

                  {/* Left Col: Image Mosaic */}
                  <div className="hidden h-[60vh] md:col-span-5 md:block">
                      <div className="relative h-full w-full overflow-hidden bg-neutral-900">
                           <img 
                              src={imageSrc as string}
                              className="h-full w-full object-cover grayscale opacity-70 transition-transform duration-700 hover:scale-105" 
                              alt="Abstract Texture"
                           />
                      </div>
                  </div>

                  {/* Right Col: Text Content */}
                  <div className="md:col-span-7 flex flex-col justify-center">
                      <h3 className="font-['Syne'] text-3xl md:text-5xl font-bold uppercase mb-8 text-[#E5E640]">
                          {aboutData?.secondary_title || "A Living Gallery"}
                      </h3>
                      <div className="space-y-6 font-['Cairo'] text-lg md:text-xl text-white/70 font-light leading-relaxed">
                          <p>
                              From painters and poets to digital creators, musicians, designers, filmmakers, and dreamers —
                              <span className="text-white font-normal"> Abstraction | Tajreed celebrates the boundless language of art.</span>
                          </p>
                          <p>
                              It’s a space where styles blend, ideas collide, and creativity thrives beyond borders and labels. 
                              Together, we’re building a living gallery of human imagination — where abstraction is not just a style, 
                              but a way of seeing the world in all its colors, textures, and voices.
                          </p>
                          <p className="pt-4 border-t border-white/10 text-white font-normal text-2xl md:text-3xl font-['Syne']">
                              Join us as we connect, create, and redefine what art can be.
                          </p>
                      </div>
                  </div>

              </div>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
};

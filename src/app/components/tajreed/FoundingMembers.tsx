import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { Sparkles, Palette, Users, Fingerprint, Eye, Scroll } from 'lucide-react';
import hatimImage from '../../../assets/hatim.jpeg';
import moheyImage from '../../../assets/mohey.jpg';
import mwadaImage from '../../../assets/mwada.jpeg';
import { useCms } from '@/imports/CmsContext';
import { mapArtist, sortByOrder } from '@/imports/cmsMappers';

const members = [
  {
    name: "Mohammed Hatim",
    role: "Artistic Director",
    quote: "Created by many, Felt by all.",
    image: hatimImage,
    icon: Sparkles
  },
  {
    name: "Mohey Aghiela",
    role: "UI/UX Designer",
    quote: "lock it, fill it, call it, find it View it, code it, jam – unlock it",
    image: moheyImage,
    icon: Palette
  },
  {
    name: "Mawada Bouzidi ",
    role: "Digital Artist",
    quote: "Ancient patterns, modern perspective.",
    image: mwadaImage,
    icon: Palette
  },
  {
    name: "Karim Hassin",
    role: "Co-founder",
    quote: "Abstraction is the language we use to speak the unspoken.",
    image: "https://images.unsplash.com/photo-1626470601402-5c6e8b2dc8d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBvcnRyYWl0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY5NTQwMTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Fingerprint
  },
  {
    name: "Hassan Reda",
    role: "Visual Strategist",
    quote: "We design the invisible lines that connect us.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbiUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MXx8fHwxNzY5NTQwMTM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Eye
  },
  {
    name: "Nadia Soliman",
    role: "Archivist",
    quote: "History is a fluid concept, forever changing.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMGdvbWFuJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfHx8fDE3Njk1NDAxMzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Scroll
  }
];

export const FoundingMembers = () => {
  const { homePage } = useCms();
  const cmsMembers = homePage?.founding_members?.members;
  const displayMembers = Array.isArray(cmsMembers) && cmsMembers.length
    ? sortByOrder(cmsMembers).map((member, index) => ({ ...members[index % members.length], ...mapArtist(member, index) }))
    : members;
  const block = homePage?.founding_members;
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Transform vertical scroll to horizontal movement for mobile
  // Moving -85% ensures we see the last card fully by the end of the scroll
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);

  return (
    <>
      {/* MOBILE LAYOUT: Scroll-driven horizontal movement */}
      <section ref={containerRef} className="md:hidden relative h-[400vh] bg-[#0a0a0a] text-white">
         <div className="sticky top-0 relative h-screen flex flex-col justify-center overflow-hidden pl-6">
            <div className="mb-8 w-full pr-6">
                <div className="flex flex-col items-start border-b border-[#ffffff33] pb-4">
                    <h2 className="font-['Syne'] text-4xl font-bold uppercase tracking-wide">
                        {block?.title || "Founding Members"}
                    </h2>
                    <p className="mt-2 font-['Aref_Ruqaa'] text-lg text-[#9DCA59]">
                        {block?.subtitle || "The voices behind the movement"}
                    </p>
                    <p className="font-['Cairo'] text-[#ffffff80] text-xs uppercase tracking-widest mt-4">
                        Scroll to explore
                    </p>
                </div>
            </div>
            
            <motion.div 
                style={{ x }} 
                className="flex gap-6 w-max items-start will-change-transform transform-gpu"
            >
              {displayMembers.map((member, index) => (
                  <div key={index} className="w-[75vw] shrink-0 flex flex-col group">
                     {/* Image Container */}
                     <div className="relative aspect-square overflow-hidden bg-[#ffffff0d] mb-4 will-change-transform">
                        <ImageWithFallback 
                          src={member.image} 
                          alt={member.name}
                          className="h-full w-full object-cover grayscale"
                        />
                        <div className="absolute inset-0 bg-[#00000033]" />
                     </div>

                     {/* Content */}
                     <div className="flex flex-col items-start">
                        <div className="flex items-center gap-2 mb-1">
                          <member.icon className="w-3 h-3 text-[#9DCA59]" />
                          <span className="font-['Syne'] text-[#9DCA59] text-[0.6rem] uppercase tracking-[0.2em]">
                              {member.role}
                          </span>
                        </div>
                        <h3 className="font-['Syne'] text-lg font-bold leading-none mb-3 text-[#ffffffe6]">
                          {member.name}
                        </h3>
                        <div className="pl-3 border-l border-[#ffffff33]">
                           <p className="font-['Cairo'] text-xs text-[#ffffff99] leading-relaxed">
                              "{member.quote}"
                           </p>
                        </div>
                     </div>
                  </div>
              ))}
            </motion.div>
         </div>
      </section>

      {/* DESKTOP LAYOUT: Traditional Grid */}
      <section className="hidden md:block bg-[#0a0a0a] text-white p-[80px] md:px-12 lg:px-20 relative overflow-hidden">
         {/* Header - Full Width relative to padding */}
         <div className="w-full mb-12 flex flex-col items-start border-b border-[#ffffff33] pb-6">
              <h2 className="font-['Syne'] text-4xl md:text-5xl font-bold uppercase tracking-wide">
                  {block?.title || "Founding Members"}
              </h2>
              <p className="mt-4 font-['Aref_Ruqaa'] text-lg text-[#9DCA59]">
                  {block?.subtitle || "The voices behind the movement"}
              </p>
         </div>

         {/* Grid Container - Constrained Width to keep images small */}
         <div className="max-w-4xl mx-auto">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
                {displayMembers.map((member, index) => (
                  <div key={index} className="flex flex-col group cursor-pointer">
                     {/* Image Container */}
                     <div className="relative aspect-square overflow-hidden bg-[#ffffff0d] mb-4">
                        <ImageWithFallback 
                          src={member.image} 
                          alt={member.name}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-[#00000033] group-hover:bg-transparent transition-colors duration-500" />
                     </div>

                     {/* Content */}
                     <div className="flex flex-col items-start">
                        <div className="flex items-center gap-2 mb-1">
                          <member.icon className="w-3 h-3 text-[#9DCA59]" />
                          <span className="font-['Syne'] text-[#9DCA59] text-[0.6rem] uppercase tracking-[0.2em]">
                              {member.role}
                          </span>
                        </div>
                        <h3 className="font-['Syne'] text-lg font-bold leading-none mb-3 group-hover:text-[#ffffffcc] transition-colors">
                          {member.name}
                        </h3>
                        <div className="pl-3 border-l border-[#ffffff33]">
                           <p className="font-['Cairo'] text-xs text-[#ffffff99] leading-relaxed">
                              "{member.quote}"
                           </p>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
         </div>
      </section>
    </>
  );
};

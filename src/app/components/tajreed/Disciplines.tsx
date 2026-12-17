import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useCms } from '@/imports/CmsContext';
import { mapDiscipline, sortByOrder } from '@/imports/cmsMappers';

const disciplines = [
  { name: "PAINTING", ar: "رسم", color: "#9DCA59" },
  { name: "POETRY", ar: "شعر", color: "#E5E640" },
  { name: "DIGITAL", ar: "رقمي", color: "#F0F0F0" },
  { name: "SOUND", ar: "صوت", color: "#FF4444" },
  { name: "FILM", ar: "فيلم", color: "#9DCA59" },
];

export const Disciplines = () => {
  const { homePage } = useCms();
  const cmsDisciplines = homePage?.disciplines?.items;
  const displayDisciplines = Array.isArray(cmsDisciplines) && cmsDisciplines.length
    ? sortByOrder(cmsDisciplines).map(mapDiscipline)
    : disciplines;
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center bg-[#050505] px-4 py-20">
      <h3 className="mb-10 text-center font-['Syne'] text-sm uppercase tracking-widest text-white/50">
        Forms of Expression
      </h3>
      
      <div className="flex flex-wrap justify-center gap-4 md:gap-10">
        {displayDisciplines.map((item, index) => (
          <motion.div
            key={index}
            className="relative cursor-pointer"
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            whileHover={{ scale: 1.1, rotate: Math.random() * 10 - 5 }}
          >
            <h2 className={`
              text-6xl md:text-9xl font-bold uppercase transition-all duration-300
              ${hovered === index ? 'text-transparent stroke-text' : 'text-[#222]'}
            `}
            style={{ 
                WebkitTextStroke: hovered === index ? `2px ${item.color}` : 'none',
                color: hovered === index ? 'transparent' : '#222'
            }}
            >
              {item.name}
            </h2>
            
            {/* Arabic Overlay */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 mix-blend-difference">
              <span className={`
                font-['Aref_Ruqaa'] text-4xl md:text-6xl text-[#F0F0F0]
                ${hovered === index ? 'opacity-100 blur-none' : 'opacity-0 blur-sm'}
                transition-all duration-300
              `}>
                {item.ar}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

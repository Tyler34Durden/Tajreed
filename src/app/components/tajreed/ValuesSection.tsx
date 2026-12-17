import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Layers, Scale, Sparkles, Infinity } from 'lucide-react';
import { useCms } from '@/imports/CmsContext';
import { mapValue, sortByOrder } from '@/imports/cmsMappers';

const values = [
  {
    id: 1,
    title: "Unity Without Uniformity",
    ar_title: "وحدة بلا تطابق",
    desc: "We believe art does not need to look the same to belong together. Difference is not noise — it is energy.",
    colSpan: "md:col-span-2",
    icon: Layers
  },
  {
    id: 2,
    title: "No Hierarchy",
    ar_title: "لا هرمية",
    desc: "A poem is not smaller than a film. A sound piece is not less than a painting. Every medium has equal weight.",
    colSpan: "md:col-span-1",
    icon: Scale
  },
  {
    id: 3,
    title: "Openness Over Perfection",
    ar_title: "انفتاح لا كمال",
    desc: "We value honesty, curiosity, and experimentation. We are not interested in trends, polish, or status.",
    colSpan: "md:col-span-1",
    icon: Sparkles
  },
  {
    id: 4,
    title: "Process = Outcome",
    ar_title: "العملية = النتيجة",
    desc: "Art does not need to be finished to be meaningful. Dialogue, evolution, and collaboration matter.",
    colSpan: "md:col-span-2",
    icon: Infinity
  }
];

export const ValuesSection = () => {
  const { homePage } = useCms();
  const cmsValues = homePage?.values?.items;
  const displayValues = Array.isArray(cmsValues) && cmsValues.length
    ? sortByOrder(cmsValues).map(mapValue)
    : values;
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Transform vertical scroll to horizontal movement for mobile
  // -85% ensures we see the last card fully by the end of the scroll
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85%"]);

  return (
    <>
        {/* MOBILE LAYOUT: Scroll-driven horizontal movement */}
        <section ref={containerRef} className="md:hidden relative h-[300vh] bg-[#0E0E0E] text-[#F0F0F0]">
            <div className="sticky top-0 relative h-screen flex flex-col justify-center overflow-hidden px-6">
                <div className="mb-10 border-b border-[#ffffff1a] pb-6 w-full">
                    <h2 className="font-['Syne'] text-4xl uppercase font-bold mb-2">Our Values</h2>
                    <h2 className="font-['Aref_Ruqaa'] text-3xl text-[#9DCA59]">قيمنا</h2>
                    <p className="font-['Cairo'] text-[#ffffff80] text-xs uppercase tracking-widest mt-4">
                        Scroll to explore
                    </p>
                </div>
                
                <motion.div 
                    style={{ x }} 
                    className="flex gap-6 w-max items-stretch will-change-transform transform-gpu [&_.blur-3xl]:!hidden [&_*]:!transition-none"
                >
                    {displayValues.map((value) => (
                        <div key={value.id} className="w-[85vw] shrink-0">
                            <ValueCard data={value} />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>

        {/* DESKTOP LAYOUT: Traditional Grid */}
        <section className="hidden md:flex relative bg-[#0E0E0E] text-[#F0F0F0] py-40 px-6 min-h-screen flex-col justify-center">
            <div className="max-w-7xl mx-auto w-full">
                <div className="mb-20 flex flex-row justify-between items-end border-b border-[#ffffff1a] pb-10">
                    <div>
                        <h2 className="font-['Syne'] text-6xl uppercase font-bold mb-2">Our Values</h2>
                        <h2 className="font-['Aref_Ruqaa'] text-5xl text-[#9DCA59]">قيمنا</h2>
                    </div>
                    <p className="font-['Cairo'] text-[#ffffff80] text-sm uppercase tracking-widest">
                        Hover to discover
                    </p>
                </div>

                <div className="grid grid-cols-3 gap-8">
                    {displayValues.map((value) => (
                        <div key={value.id} className={value.colSpan}>
                            <ValueCard data={value} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </>
  );
};

const ValueCard = ({ data }: { data: any }) => {
    const [isHovered, setIsHovered] = useState(false);
    const Icon = data.icon;

    return (
        <motion.div
            className={`
                relative bg-[#111] p-8 md:p-12 h-full min-h-[300px] flex flex-col justify-between
                border border-[#ffffff0d] hover:border-[#E5E64080] transition-colors duration-500 cursor-crosshair
                group overflow-hidden
            `}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
        >
            {/* Background Abstract Shape */}
            <motion.div 
                className="absolute -right-20 -bottom-20 w-60 h-60 bg-[#9DCA590D] rounded-full blur-3xl group-hover:bg-[#E5E6401A] transition-colors duration-500"
                animate={{ 
                    scale: isHovered ? 1.5 : 1,
                    rotate: isHovered ? 45 : 0 
                }}
            />

            <div className="relative z-10">
                 <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                        <span className="font-['Syne'] text-xs text-[#ffffff4d] uppercase tracking-[0.2em] group-hover:text-[#E5E640] transition-colors">
                            0{data.id}
                        </span>
                        {Icon && <Icon className="w-5 h-5 text-[#9DCA59] group-hover:text-[#E5E640] transition-colors" />}
                    </div>
                    <motion.div 
                        animate={{ rotate: isHovered ? 90 : 0 }}
                        className="text-[#ffffff4d] group-hover:text-[#E5E640]"
                    >
                        +
                    </motion.div>
                </div>

                <h3 className="font-['Syne'] text-2xl md:text-4xl font-black uppercase leading-none mb-2 group-hover:text-white transition-colors duration-300">
                    {data.title}
                </h3>
                <h4 className="font-['Aref_Ruqaa'] text-xl md:text-2xl text-[#9DCA59] opacity-70 mb-6 group-hover:opacity-100 transition-opacity">
                    {data.ar_title}
                </h4>
            </div>

            <div className="relative z-10 mt-auto">
                <motion.p 
                    className="font-['Cairo'] text-lg md:text-xl text-[#ffffffb3] font-light leading-relaxed"
                    initial={{ opacity: 0.5, y: 10 }}
                    animate={{ 
                        opacity: isHovered ? 1 : 0.5,
                        y: isHovered ? 0 : 10
                    }}
                >
                    {data.desc}
                </motion.p>
            </div>
        </motion.div>
    )
}

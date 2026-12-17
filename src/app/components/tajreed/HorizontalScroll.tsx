import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { useCms } from '@/imports/CmsContext';
import { mapCommunityProject, sortByOrder } from '@/imports/cmsMappers';

const pairings = [
  { 
    name: "PAINTER × MUSICIAN", 
    ar: "رسام × موسيقي", 
    desc: "A collision of sight and sound.", 
    img: "https://images.unsplash.com/photo-1646523775174-b6a9e2ff0b91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhaW50aW5nJTIwbXVzaWMlMjB2aXN1YWxpemF0aW9ufGVufDF8fHx8MTc2OTAxODI2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    collaborators: ["Layla Al-Fayed", "Marcus Chen"],
    role1: "Painter",
    role2: "Musician"
  },
  { 
    name: "POET × DIGITAL DESIGNER", 
    ar: "شاعر × مصمم رقمي", 
    desc: "Words becoming textures.", 
    img: "https://images.unsplash.com/photo-1765408216928-30e981aec54d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwZ2xpdGNoJTIwYXJ0JTIwdHlwb2dyYXBoeXxlbnwxfHx8fDE3NjkwMTgyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    collaborators: ["Omar Khalil", "Sarah Jenkins"],
    role1: "Poet",
    role2: "Digital Designer"
  },
  { 
    name: "FILMMAKER × SCULPTOR", 
    ar: "صانع أفلام × نحات", 
    desc: "Time captured in form.", 
    img: "https://images.unsplash.com/photo-1752614060011-500036a39124?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleHBlcmltZW50YWwlMjBmaWxtJTIwc2N1bHB0dXJlJTIwYWJzdHJhY3R8ZW58MXx8fHwxNzY5MDE4MjczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    collaborators: ["Hassan Ali", "Elena Rodriguez"],
    role1: "Filmmaker",
    role2: "Sculptor"
  },
  { 
    name: "SOUND × IMAGE", 
    ar: "صوت × صورة", 
    desc: "Frequency visualized.", 
    img: "https://images.unsplash.com/photo-1694009245674-9ad7f422d436?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3VuZCUyMHdhdmUlMjBhYnN0cmFjdCUyMGFydHxlbnwxfHx8fDE3NjkwMTgyNzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    collaborators: ["Zayn Malik", "Anna K."],
    role1: "Sound Artist",
    role2: "Visual Artist"
  },
];

export const HorizontalScroll = () => {
  const { homePage } = useCms();
  const cmsProjects = homePage?.community?.projects;
  const displayPairings = Array.isArray(cmsProjects) && cmsProjects.length
    ? sortByOrder(cmsProjects).map((project, index) => ({ ...pairings[index % pairings.length], ...mapCommunityProject(project) }))
    : pairings;
  const block = homePage?.community;
  const targetRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<typeof pairings[0] | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Increased negative range to -100% to ensure the last card is fully revealed
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-100%"]);

  // Lock body scroll when page is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  return (
    <motion.section ref={targetRef} style={{ position: 'relative' }} className="relative h-[300vh] bg-[#050505]">
      <div className="sticky top-0 relative flex h-screen flex-col justify-center overflow-hidden mt-[30px] mr-[0px] mb-[0px] ml-[0px]">
        
        <div className="absolute top-10 left-10 md:left-20 z-10">
            <h3 className="font-['Syne'] text-sm md:text-base uppercase tracking-widest text-white/70">{block?.title || "Built by the Community"}</h3>
            <h2 className="font-['Aref_Ruqaa'] text-2xl md:text-4xl text-[#9DCA59] mt-2">بنيت من قبل المجتمع</h2>
        </div>

        <motion.div 
            style={{ x }} 
            className="flex gap-10 md:gap-20 pl-10 md:pl-20 items-center w-max will-change-transform transform-gpu [&_.group]:!transition-none [&_img]:!transition-none"
        >
          {displayPairings.map((item, index) => (
            <PairingCard 
                key={index} 
                item={item} 
                index={index} 
                onClick={() => setSelectedProject(item)}
            />
          ))}
          {/* Increased buffer significantly to push the scroll boundary */}
          <div className="w-[30vw] shrink-0" />
        </motion.div>
        
        {/* Floating instruction */}
        <motion.div 
            whileHover={{ x: 10, color: "#E5E640", fontWeight: 700, transition: { duration: 0.2 } }}
            className="absolute bottom-10 left-10 text-white/50 font-['Syne'] text-sm uppercase cursor-pointer">
            {block?.subtitle || "Art grows when it collides"}
        </motion.div>
      </div>

      {/* Full Page Project Detail */}
      <AnimatePresence>
        {selectedProject && (
            <ProjectPage project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </motion.section>
  );
};

const PairingCard = ({ item, index, onClick }: { item: any, index: number, onClick: () => void }) => {
    return (
        <div 
            onClick={onClick}
            className="relative h-[60vh] w-[80vw] md:w-[50vw] max-w-[600px] shrink-0 overflow-hidden bg-neutral-900 group border-l-2 border-white/20 hover:border-[#E5E640] transition-colors duration-500 pl-4 md:pl-8 cursor-pointer"
        >
            <div className="relative h-full w-full overflow-hidden">
                <img src={item.img} alt={item.name} className="h-full w-full object-cover opacity-60 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-90 group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
                    <div className="flex flex-col">
                         <span className="font-['Syne'] text-xs font-bold uppercase tracking-widest text-[#9DCA59] mb-2">Pairing 0{index + 1}</span>
                        <h2 className="text-3xl md:text-5xl font-black uppercase text-white font-['Syne'] leading-none mb-2">{item.name}</h2>
                        <p className="text-2xl md:text-4xl text-[#E5E640] font-['Aref_Ruqaa'] mb-4">{item.ar}</p>
                        <p className="font-['Cairo'] text-white/80 text-lg md:text-xl font-light">{item.desc}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

const ProjectPage = ({ project, onClose }: { project: any, onClose: () => void }) => {
    return (
        <motion.div
            className="fixed inset-0 z-[9999] bg-[#050505] overflow-y-auto"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} // Smooth slide up
        >
             {/* Hide global navbar */}
             <style>{`nav { display: none !important; }`}</style>

             {/* Page Header / Nav */}
             <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 bg-[#050505]/90 backdrop-blur-md border-b border-white/10">
                <span className="font-['Syne'] text-xs font-bold uppercase tracking-widest text-[#9DCA59]">
                    Project Case Study
                </span>
                <button 
                    onClick={onClose} 
                    className="group flex items-center gap-2 text-white hover:text-[#E5E640] transition-colors"
                >
                    <span className="font-['Syne'] uppercase text-sm font-bold tracking-wider group-hover:-translate-x-1 transition-transform">Close</span>
                    <X size={24} />
                </button>
             </div>

             {/* Content Wrapper */}
             <div className="max-w-[1920px] mx-auto px-6 md:px-12 py-10 md:py-20">
                
                {/* Header Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 md:mb-32">
                    <div>
                         <span className="block font-mono text-[#E5E640] text-sm mb-4">01. THE CONCEPT</span>
                        <h1 className="text-5xl md:text-8xl font-black uppercase text-white font-['Syne'] leading-[0.9] mb-6">
                            {project.role1} <span className="text-[#333]">×</span> <br/> {project.role2}
                        </h1>
                         <h2 className="font-['Aref_Ruqaa'] text-3xl md:text-5xl text-gray-500">{project.ar}</h2>
                    </div>
                    <div className="flex flex-col justify-end">
                        <p className="text-xl md:text-3xl text-gray-200 font-['Cairo'] font-light leading-relaxed">
                            "{project.desc}"
                        </p>
                    </div>
                </div>

                {/* Hero Image - Full Width */}
                <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="w-full h-[60vh] md:h-[90vh] mb-24 overflow-hidden bg-[#111]"
                >
                    <img src={project.img} className="w-full h-full object-cover" alt={project.name} />
                </motion.div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 border-t border-white/10 pt-16">
                    
                    {/* Collaborators Column */}
                    <div className="md:col-span-4 lg:col-span-3">
                        <h3 className="font-['Syne'] text-xs uppercase tracking-widest text-[#9DCA59] mb-10">
                            The Collaborators
                        </h3>
                        <div className="space-y-12">
                            <div className="group">
                                <span className="block text-gray-500 text-[10px] font-mono uppercase mb-2">Role: {project.role1}</span>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center text-white font-['Syne'] font-bold text-xl">
                                        {project.collaborators[0].charAt(0)}
                                    </div>
                                    <p className="text-2xl text-white font-['Syne'] font-bold group-hover:text-[#E5E640] transition-colors cursor-pointer">
                                        {project.collaborators[0]}
                                    </p>
                                </div>
                            </div>
                            <div className="group">
                                <span className="block text-gray-500 text-[10px] font-mono uppercase mb-2">Role: {project.role2}</span>
                                <div className="flex items-center gap-4">
                                     <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center text-white font-['Syne'] font-bold text-xl">
                                        {project.collaborators[1].charAt(0)}
                                    </div>
                                    <p className="text-2xl text-white font-['Syne'] font-bold group-hover:text-[#E5E640] transition-colors cursor-pointer">
                                        {project.collaborators[1]}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-20">
                             <button className="px-8 py-4 bg-white text-black font-['Syne'] font-bold uppercase hover:bg-[#E5E640] transition-colors w-full md:w-auto">
                                View Portfolio
                            </button>
                        </div>
                    </div>

                    {/* Description Column */}
                    <div className="md:col-span-8 lg:col-span-9">
                         <h3 className="font-['Syne'] text-xs uppercase tracking-widest text-[#9DCA59] mb-10">
                            About the Collaboration
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 font-['Cairo'] text-lg text-gray-400 leading-relaxed">
                            <div>
                                <p className="mb-6">
                                    This collaboration explores the intersection of {project.role1.toLowerCase()} and {project.role2.toLowerCase()}. 
                                    By merging their distinct methodologies, {project.collaborators[0]} and {project.collaborators[1]} created a work that transcends individual classification.
                                </p>
                                <p>
                                    The challenge was to find a common ground where the visual impact of the {project.role1.toLowerCase()} could meet the structural integrity of the {project.role2.toLowerCase()}.
                                </p>
                            </div>
                            <div>
                                <p className="mb-6">
                                    The process began with a series of digital exchanges, eventually evolving into a unified visual language. 
                                    The resulting piece challenges the viewer to question where one discipline ends and the other begins.
                                </p>
                                <p className="text-white">
                                    "We wanted to create something that felt both ancient and futuristic—a digital artifact that carries the weight of physical history."
                                </p>
                            </div>
                        </div>
                        
                        {/* Additional Gallery Grid */}
                        <div className="mt-20 grid grid-cols-2 gap-4 md:gap-8">
                             <div className="aspect-[4/5] bg-[#111] overflow-hidden">
                                <img src={project.img} className="w-full h-full object-cover grayscale opacity-60 hover:opacity-100 transition-all duration-700 hover:scale-105" alt="Process 1" />
                             </div>
                             <div className="aspect-[4/5] bg-[#111] overflow-hidden mt-12">
                                <img src={project.img} className="w-full h-full object-cover hue-rotate-180 opacity-60 hover:opacity-100 transition-all duration-700 hover:scale-105" alt="Process 2" />
                             </div>
                        </div>
                    </div>
                </div>
             </div>
        </motion.div>
    )
}

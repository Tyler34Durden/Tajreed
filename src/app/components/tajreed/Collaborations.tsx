import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ExternalLink, Calendar, MapPin } from 'lucide-react';
import { useCms } from '@/imports/CmsContext';
import { mapCollaboration, sortByOrder } from '@/imports/cmsMappers';

// Mock Data for Collaborations
const COLLABORATIONS = [
  { 
    id: 1, 
    title: "Digital Dust", 
    partner: "Studio 404", 
    type: "Audio-Visual Installation",
    year: "2025",
    image: "https://images.unsplash.com/photo-1623611659605-d47efc841c0b?w=800&h=600&fit=crop",
    desc: "An immersive exploration of data decay and digital residue. We collected 1TB of corrupted files and turned them into a symphony of noise.",
    location: "Berlin, DE",
    link: "#"
  },
  { 
    id: 2, 
    title: "Synthesized Soul", 
    partner: "Neo-Tokyo Collective", 
    type: "Interactive Web Experience",
    year: "2024",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&h=600&fit=crop",
    desc: "Can an AI feel nostalgia? This project uses generative algorithms to create memories that never happened, based on user input.",
    location: "Online",
    link: "#"
  },
  { 
    id: 3, 
    title: "Void Structure", 
    partner: "Arch_Lab", 
    type: "Spatial Design",
    year: "2025",
    image: "https://images.unsplash.com/photo-1492551557933-34265f7af79e?w=800&h=600&fit=crop",
    desc: "Physical architecture meeting digital void. A pavilion built with negative space in mind, augmented by AR layers.",
    location: "Dubai, UAE",
    link: "#"
  },
  { 
    id: 4, 
    title: "Echo Chamber", 
    partner: "Soundscape Inc.", 
    type: "Sonic Performance",
    year: "2024",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    desc: "A 24-hour continuous generative sound performance that reacts to global stock market fluctuations.",
    location: "London, UK",
    link: "#"
  },
  { 
    id: 5, 
    title: "Pixel Bleed", 
    partner: "Glitch_Mod", 
    type: "Fashion Capsule",
    year: "2025",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=600&fit=crop",
    desc: "Wearable tech that disrupts camera sensors. Fashion for the surveillance age.",
    location: "Paris, FR",
    link: "#"
  },
  { 
    id: 6, 
    title: "Algorithmic Botany", 
    partner: "Green Code", 
    type: "Generative Art",
    year: "2024",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&h=600&fit=crop",
    desc: "Plants that grow based on social media sentiment analysis. A garden of data.",
    location: "Singapore, SG",
    link: "#"
  }
];

interface CollaborationsProps {
  onBack: () => void;
}

export const Collaborations: React.FC<CollaborationsProps> = ({ onBack }) => {
  const { homePage } = useCms();
  const cmsCollaborations = homePage?.collaborations?.items;
  const displayCollaborations = Array.isArray(cmsCollaborations) && cmsCollaborations.length
    ? sortByOrder(cmsCollaborations).map((collab, index) => ({ ...COLLABORATIONS[index % COLLABORATIONS.length], ...mapCollaboration(collab, index) }))
    : COLLABORATIONS;
  const block = homePage?.collaborations;
  const [selectedCollab, setSelectedCollab] = useState<typeof COLLABORATIONS[0] | null>(null);

  useEffect(() => {
    if (selectedCollab) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCollab]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F0F0F0] pt-32 px-4 md:px-20 pb-20 overflow-x-hidden">
        {/* Header */}
        <div className="flex flex-col mb-20 gap-8">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
            >
                <button 
                    onClick={onBack}
                    className="flex items-center gap-2 text-white/50 hover:text-[#E5E640] transition-colors mb-6 group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-['Syne'] uppercase tracking-wider text-sm">Back to Main</span>
                </button>
                <h1 className="font-['Syne'] text-5xl md:text-8xl font-bold uppercase text-white leading-none">
                    Collab<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5E640] to-[#9DCA59]">orations</span>
                </h1>
            </motion.div>
            
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="max-w-xl"
            >
                <div className="flex flex-col gap-6">
                    <p className="font-['Cairo'] text-lg text-white/60 font-light">
                        Intersecting with other entities to distort boundaries and create new realities.
                    </p>
                    <div className="flex gap-6 text-xs font-mono uppercase tracking-widest text-white/40">
                        <div className="flex flex-col border-l-2 border-[#E5E640] pl-3">
                            <span className="text-[#E5E640] font-bold text-sm">0{displayCollaborations.length}</span>
                            <span>Projects</span>
                        </div>
                        <div className="flex flex-col border-l-2 border-[#9DCA59] pl-3">
                            <span className="text-[#9DCA59] font-bold text-sm">2024-25</span>
                            <span>Timeline</span>
                        </div>
                        <div className="flex flex-col border-l-2 border-white/20 pl-3">
                            <span className="text-white/60 font-bold text-sm">Global</span>
                            <span>Scope</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayCollaborations.map((collab, index) => (
                <motion.div
                    key={collab.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedCollab(collab)}
                    className="group cursor-pointer"
                >
                    <div className="relative aspect-square overflow-hidden bg-white/5 border border-white/10 mb-4">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                        <img 
                            src={collab.image} 
                            alt={collab.title} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                        />
                        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-10 h-10 rounded-full bg-[#E5E640] text-black flex items-center justify-center">
                                <ExternalLink size={18} />
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-['Syne'] text-2xl font-bold text-white group-hover:text-[#E5E640] transition-colors uppercase">
                                {collab.title}
                            </h3>
                            <p className="font-mono text-xs text-[#9DCA59] mt-1 uppercase tracking-wider">
                                with {collab.partner}
                            </p>
                        </div>
                        <span className="font-mono text-xs text-white/30 border border-white/10 px-2 py-1">
                            {collab.year}
                        </span>
                    </div>
                </motion.div>
            ))}
        </div>

        {/* Detail Modal */}
        <AnimatePresence>
            {selectedCollab && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-8 h-[100dvh]">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedCollab(null)}
                        className="absolute inset-0 bg-black/95 backdrop-blur-md"
                    />
                    
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative w-full h-full md:h-auto md:max-h-[90vh] max-w-4xl bg-[#0a0a0a] border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-2xl shadow-[#E5E640]/10"
                    >
                        <button 
                            onClick={() => setSelectedCollab(null)}
                            className="absolute top-4 right-4 z-50 bg-black/50 p-2 rounded-full text-white/70 hover:text-white border border-white/10 hover:border-[#E5E640] transition-all"
                        >
                            <X size={24} />
                        </button>

                        {/* Image Side */}
                        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                            <img 
                                src={selectedCollab.image} 
                                alt={selectedCollab.title} 
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent md:bg-gradient-to-r" />
                        </div>

                        {/* Content Side */}
                        <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto">
                            <div className="space-y-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="bg-[#9DCA59]/10 text-[#9DCA59] px-3 py-1 text-xs font-mono uppercase tracking-widest border border-[#9DCA59]/20">
                                            {selectedCollab.type}
                                        </span>
                                    </div>
                                    <h2 className="font-['Syne'] text-4xl font-bold uppercase text-white mb-2">
                                        {selectedCollab.title}
                                    </h2>
                                    <p className="font-['Cairo'] text-xl text-white/50">
                                        <span className="text-white/30 text-sm font-mono uppercase mr-2">Collab w/</span>
                                        {selectedCollab.partner}
                                    </p>
                                </div>

                                <div className="h-px w-full bg-white/10" />

                                <p className="font-['Cairo'] text-lg text-white/80 leading-relaxed font-light">
                                    {selectedCollab.desc}
                                </p>

                                <div className="grid grid-cols-2 gap-4 pt-4">
                                    <div className="flex items-center gap-3 text-white/50">
                                        <Calendar size={18} className="text-[#E5E640]" />
                                        <span className="font-mono text-sm">{selectedCollab.year}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-white/50">
                                        <MapPin size={18} className="text-[#E5E640]" />
                                        <span className="font-mono text-sm">{selectedCollab.location}</span>
                                    </div>
                                </div>

                                <div className="pt-8 mt-auto">
                                    <button className="w-full py-4 bg-white text-black font-['Syne'] font-bold uppercase hover:bg-[#E5E640] transition-colors">
                                        View Project
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    </div>
  );
};

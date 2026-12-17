import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, X, ExternalLink, Calendar, MapPin, Ticket, User, Info, Grid as GridIcon } from 'lucide-react';
import { useCms } from '@/imports/CmsContext';
import { mapExhibition, sortByOrder } from '@/imports/cmsMappers';

// Mock Data for Exhibitions with extended details
const EXHIBITIONS = [
  {
    id: 1,
    title: "Fragments of Light",
    date: "MAR 2024",
    location: "Riyadh, SA",
    image: "https://images.unsplash.com/photo-1518331483807-f63962b994b5?w=800&h=600&fit=crop",
    desc: "An exploration of how light interacts with digital surfaces. This exhibition featured 12 suspended screens projecting generative light patterns that reacted to the movement of visitors.",
    curator: "Noor Al-Faisal",
    stats: { visitors: "12.5k", artworks: 24, artists: 8 },
    about: "Fragments of Light challenges the perception of intangibility in the digital age. By materializing algorithms into lumens, the exhibition creates a space where code casts shadows. The installation uses real-time motion capture to influence the velocity and color temperature of the projected particles, making every visitor a co-creator of the ambiance.",
    artworks: [
        { title: "Luminescence I", artist: "Sarah Al-Saud", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&h=800&fit=crop" },
        { title: "Photon Decay", artist: "Davide Rosso", image: "https://images.unsplash.com/photo-1625572648016-1a8e837e0502?w=800&h=800&fit=crop" },
        { title: "Refraction", artist: "Studio Void", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=800&fit=crop" },
        { title: "Shadow Code", artist: "Noor Al-Faisal", image: "https://images.unsplash.com/photo-1515462277126-2dd0c162007a?w=800&h=800&fit=crop" }
    ]
  },
  {
    id: 2,
    title: "Static Noise",
    date: "DEC 2023",
    location: "Cairo, EG",
    image: "https://images.unsplash.com/photo-1542272617-08f086303b96?w=800&h=600&fit=crop",
    desc: "Visualizing the hidden noise of urban environments. We recorded audio from 50 different streets in Cairo and translated them into static visual textures printed on large-scale canvas.",
    curator: "Karim Hassan",
    stats: { visitors: "8.2k", artworks: 15, artists: 3 },
    about: "Cairo is a city of layers—sound upon sound, history upon history. Static Noise attempts to flatten these layers into visual artifacts. Using Fast Fourier Transform (FFT) algorithms, audio recordings of Tahrir Square, Zamalek, and Maadi were converted into high-contrast visual noise maps, printed on 3-meter tall industrial canvas.",
    artworks: [
        { title: "Tahrir Frequency", artist: "Karim Hassan", image: "https://images.unsplash.com/photo-1550684847-75bdda21cc95?w=800&h=800&fit=crop" },
        { title: "Nile Static", artist: "Layla M.", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop" },
        { title: "Downtown Decibel", artist: "Karim Hassan", image: "https://images.unsplash.com/photo-1614850523060-8da1d56e37dc?w=800&h=800&fit=crop" }
    ]
  },
  {
    id: 3,
    title: "Digital Mirage",
    date: "JUN 2024",
    location: "AlUla, SA",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&h=600&fit=crop",
    desc: "A site-specific installation in the desert of AlUla. Using projection mapping on natural rock formations to create 'digital water' that appears to flow and evaporate in real-time.",
    curator: "Sarah Anderson",
    stats: { visitors: "5k", artworks: 4, artists: 2 },
    about: "In the arid landscapes of AlUla, water is life, and in the digital landscape, data is water. Digital Mirage bridges these concepts. High-lumen laser projectors map fluid simulations onto sandstone cliffs, creating a hyper-realistic illusion of waterfalls and rivers that respond to wind data collected from local sensors.",
    artworks: [
        { title: "Oasis 01", artist: "Flux Collective", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop" },
        { title: "Sand Script", artist: "Sarah Anderson", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=800&fit=crop" },
        { title: "Mirage Data", artist: "Flux Collective", image: "https://images.unsplash.com/photo-1492551557933-34265f7af79e?w=800&h=800&fit=crop" }
    ]
  },
  {
    id: 4,
    title: "Code/Canvas",
    date: "SEP 2024",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&h=600&fit=crop",
    desc: "A retrospective of early generative art algorithms. Displaying the raw code alongside the visual output, blurring the line between the tool and the masterpiece.",
    curator: "Omar Khalid",
    stats: { visitors: "22k", artworks: 50, artists: 12 },
    about: "Is the art the image, or the code that generated it? Code/Canvas argues for the latter. This exhibition prints the source code of famous generative works on transparent acrylic, overlaying it on the resulting image. It serves as an educational and aesthetic journey into the syntax of beauty.",
    artworks: [
        { title: "Syntax Error", artist: "Omar Khalid", image: "https://images.unsplash.com/photo-1623611659605-d47efc841c0b?w=800&h=800&fit=crop" },
        { title: "Loop 404", artist: "Aisha B.", image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=800&fit=crop" },
        { title: "Recursive", artist: "Omar Khalid", image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&h=800&fit=crop" },
        { title: "Variable X", artist: "Dev Team", image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=800&fit=crop" }
    ]
  },
  {
    id: 5,
    title: "Unseen Layers",
    date: "NOV 2024",
    location: "Beirut, LB",
    image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=600&fit=crop",
    desc: "Using Augmented Reality to reveal hidden stories within the gallery walls. Visitors used custom tablets to 'scan' the empty walls and reveal the artwork.",
    curator: "Layla Joumblatt",
    stats: { visitors: "9.1k", artworks: 10, artists: 5 },
    about: "The gallery is empty. Or is it? Unseen Layers is a commentary on the invisible infrastructure of our lives. 5G signals, WiFi waves, and history itself are invisible but omnipresent. Through AR interfaces provided at the door, visitors uncover murals, text, and 3D sculptures anchored to the physical void of the room.",
    artworks: [
        { title: "Ghost in the Shell", artist: "Layla Joumblatt", image: "https://images.unsplash.com/photo-1625572648016-1a8e837e0502?w=800&h=800&fit=crop" },
        { title: "Hidden Text", artist: "Unknown", image: "https://images.unsplash.com/photo-1542272617-08f086303b96?w=800&h=800&fit=crop" }
    ]
  },
  {
    id: 6,
    title: "Neural Dreams",
    date: "JAN 2025",
    location: "Doha, QA",
    image: "https://images.unsplash.com/photo-1550684847-75bdda21cc95?w=800&h=600&fit=crop",
    desc: "An exhibition curated entirely by AI. From the selection of artworks to the layout of the gallery space, exploring the role of artificial intelligence in curation.",
    curator: "AI Model GPT-7",
    stats: { visitors: "30k", artworks: 100, artists: 1 },
    about: "We gave GPT-7 a budget and a venue. It chose the theme, selected the works from our database, designed the marketing material, and wrote this very description. Neural Dreams is a meta-commentary on agency and taste. Does an AI have taste? The seamless flow of this exhibition suggests it might.",
    artworks: [
        { title: "Dream 01", artist: "GPT-7", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&h=800&fit=crop" },
        { title: "Dream 02", artist: "GPT-7", image: "https://images.unsplash.com/photo-1492551557933-34265f7af79e?w=800&h=800&fit=crop" },
        { title: "Dream 03", artist: "GPT-7", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=800&fit=crop" },
        { title: "Dream 04", artist: "GPT-7", image: "https://images.unsplash.com/photo-1518331483807-f63962b994b5?w=800&h=800&fit=crop" },
        { title: "Dream 05", artist: "GPT-7", image: "https://images.unsplash.com/photo-1515462277126-2dd0c162007a?w=800&h=800&fit=crop" },
        { title: "Dream 06", artist: "GPT-7", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop" }
    ]
  }
];

interface ExhibitionsProps {
  onBack: () => void;
}

export const Exhibitions: React.FC<ExhibitionsProps> = ({ onBack }) => {
  const { homePage } = useCms();
  const cmsExhibitions = homePage?.exhibitions?.items;
  const displayExhibitions = Array.isArray(cmsExhibitions) && cmsExhibitions.length
    ? sortByOrder(cmsExhibitions).map((exhibition, index) => ({ ...EXHIBITIONS[index % EXHIBITIONS.length], ...mapExhibition(exhibition, index) }))
    : EXHIBITIONS;
  const block = homePage?.exhibitions;
  const [selectedExhibition, setSelectedExhibition] = useState<typeof EXHIBITIONS[0] | null>(null);

  useEffect(() => {
    if (selectedExhibition) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedExhibition]);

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
                    className="flex items-center gap-2 text-white/50 hover:text-[#9DCA59] transition-colors mb-6 group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-['Syne'] uppercase tracking-wider text-sm">Back to Main</span>
                </button>
                <h1 className="font-['Syne'] text-5xl md:text-8xl font-bold uppercase text-white leading-none">
                    Exhibi<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9DCA59] to-[#E5E640]">tions</span>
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
                        Physical manifestations of the digital abstract. Where the screen ends and reality begins.
                    </p>
                    <div className="flex gap-6 text-xs font-mono uppercase tracking-widest text-white/40">
                        <div className="flex flex-col border-l-2 border-[#9DCA59] pl-3">
                            <span className="text-[#9DCA59] font-bold text-sm">0{displayExhibitions.length}</span>
                            <span>Galleries</span>
                        </div>
                        <div className="flex flex-col border-l-2 border-[#E5E640] pl-3">
                            <span className="text-[#E5E640] font-bold text-sm">2023-25</span>
                            <span>Timeline</span>
                        </div>
                        <div className="flex flex-col border-l-2 border-white/20 pl-3">
                            <span className="text-white/60 font-bold text-sm">MENA</span>
                            <span>Focus</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayExhibitions.map((exhibition, index) => (
                <motion.div
                    key={exhibition.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedExhibition(exhibition)}
                    className="group cursor-pointer"
                >
                    <div className="relative aspect-square overflow-hidden bg-white/5 border border-white/10 mb-4">
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                        <img 
                            src={exhibition.image} 
                            alt={exhibition.title} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                        />
                        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-10 h-10 rounded-full bg-[#9DCA59] text-black flex items-center justify-center">
                                <ExternalLink size={18} />
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-['Syne'] text-2xl font-bold text-white group-hover:text-[#9DCA59] transition-colors uppercase">
                                {exhibition.title}
                            </h3>
                            <p className="font-mono text-xs text-[#E5E640] mt-1 uppercase tracking-wider">
                                {exhibition.location}
                            </p>
                        </div>
                        <span className="font-mono text-xs text-white/30 border border-white/10 px-2 py-1">
                            {exhibition.date}
                        </span>
                    </div>
                </motion.div>
            ))}
        </div>

        {/* Full Screen Detail View */}
        <AnimatePresence>
            {selectedExhibition && (
                <motion.div 
                    initial={{ opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed inset-0 z-50 bg-[#050505] overflow-y-auto"
                >
                    {/* Header in Detail View */}
                    <div className="sticky top-0 w-full z-[60] p-6 flex justify-between items-center bg-black/80 backdrop-blur-md border-b border-white/10 mt-[0px] mr-[0px] mb-[5px] ml-[0px]">
                        <div>
                            <span className="font-['Syne'] uppercase text-white/50 text-sm tracking-widest hidden md:block">Exhibition Detail // 0{selectedExhibition.id}</span>
                        </div>
                        <button 
                            onClick={() => setSelectedExhibition(null)}
                            className="w-12 h-12 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-[#9DCA59] hover:text-black hover:border-transparent transition-all duration-300"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <div className="w-full min-h-screen">
                        
                        {/* Hero Section */}
                        <div className="relative h-[70vh] w-full">
                            <img 
                                src={selectedExhibition.image} 
                                alt={selectedExhibition.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
                            
                            <div className="absolute bottom-0 left-0 w-full md:px-20 md:pb-10 pt-[16px] pr-[80px] pb-[40px] pl-[80px] mt-[30px] mr-[0px] mb-[0px] ml-[0px]">
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="max-w-7xl relative z-20"
                                >
                                    <div className="flex flex-wrap gap-6 mb-8">
                                        <div className="flex items-center gap-2 bg-[#9DCA59] border border-[#9DCA59] px-4 py-2 rounded-full shadow-lg shadow-black/20">
                                            <Calendar size={16} className="text-black" />
                                            <span className="text-black font-mono text-xs uppercase tracking-widest">{selectedExhibition.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-[#9DCA59] border border-[#9DCA59] px-4 py-2 rounded-full shadow-lg shadow-black/20">
                                            <MapPin size={16} className="text-black" />
                                            <span className="text-black font-mono text-xs uppercase tracking-widest">{selectedExhibition.location}</span>
                                        </div>
                                    </div>

                                    <h1 className="font-['Syne'] text-5xl md:text-8xl lg:text-9xl font-black uppercase text-white leading-[0.85] mb-8 drop-shadow-2xl">
                                        {selectedExhibition.title}
                                    </h1>

                                    <p className="font-['Cairo'] text-xl md:text-3xl text-white/80 max-w-4xl font-light leading-relaxed drop-shadow-lg">
                                        {selectedExhibition.desc}
                                    </p>
                                </motion.div>
                            </div>
                        </div>

                        {/* Content Container */}
                        <div className="px-4 md:px-20 py-20 max-w-[1920px] mx-auto">
                            
                            {/* Curator & Stats Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-32">
                                <div className="md:col-span-4 space-y-8">
                                    <div className="border-t border-white/20 pt-6">
                                        <div className="flex items-center gap-2 text-[#E5E640] mb-2">
                                            <User size={18} />
                                            <span className="font-mono text-xs uppercase tracking-widest">Curator</span>
                                        </div>
                                        <p className="font-['Syne'] text-2xl text-white font-bold uppercase">{selectedExhibition.curator}</p>
                                    </div>
                                    
                                    <div className="border-t border-white/20 pt-6">
                                        <div className="flex items-center gap-2 text-[#E5E640] mb-2">
                                            <Info size={18} />
                                            <span className="font-mono text-xs uppercase tracking-widest">About The Collection</span>
                                        </div>
                                        <p className="font-['Cairo'] text-white/60 leading-relaxed">
                                            {selectedExhibition.about}
                                        </p>
                                    </div>
                                </div>

                                <div className="md:col-span-8 grid grid-cols-3 gap-4">
                                    <div className="bg-[#111] p-6 border border-white/5 flex flex-col justify-between h-40">
                                        <span className="font-mono text-white/30 text-xs uppercase">Visitors</span>
                                        <span className="font-['Syne'] text-4xl md:text-5xl text-[#9DCA59] font-bold">{selectedExhibition.stats.visitors}</span>
                                    </div>
                                    <div className="bg-[#111] p-6 border border-white/5 flex flex-col justify-between h-40">
                                        <span className="font-mono text-white/30 text-xs uppercase">Artworks</span>
                                        <span className="font-['Syne'] text-4xl md:text-5xl text-white font-bold">{selectedExhibition.stats.artworks}</span>
                                    </div>
                                    <div className="bg-[#111] p-6 border border-white/5 flex flex-col justify-between h-40">
                                        <span className="font-mono text-white/30 text-xs uppercase">Artists</span>
                                        <span className="font-['Syne'] text-4xl md:text-5xl text-white font-bold">{selectedExhibition.stats.artists}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Artworks Gallery */}
                            <div className="mb-20">
                                <div className="flex items-end justify-between mb-12 border-b border-white/10 pb-6">
                                    <h2 className="font-['Syne'] text-4xl md:text-6xl text-white font-bold uppercase">
                                        Featured <span className="text-[#9DCA59]">Works</span>
                                    </h2>
                                    <div className="hidden md:flex items-center gap-2 text-white/40">
                                        <GridIcon size={18} />
                                        <span className="font-mono text-xs uppercase tracking-widest">Selected Pieces</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {selectedExhibition.artworks.map((art, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            viewport={{ once: true }}
                                            className="group relative aspect-[4/5] overflow-hidden bg-[#111]"
                                        >
                                            <img 
                                                src={art.image} 
                                                alt={art.title} 
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                                            
                                            <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                                <h4 className="font-['Syne'] text-2xl text-white font-bold uppercase mb-1">{art.title}</h4>
                                                <p className="font-mono text-xs text-[#9DCA59] uppercase tracking-wider">By {art.artist}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Installation Views (New Section) */}


                            {/* Footer / CTA */}


                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  );
};

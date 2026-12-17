import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, FileText, Headphones, Image as ImageIcon, X, ArrowUpRight } from 'lucide-react';
import { useCms } from '@/imports/CmsContext';
import { mapArtwork, sortByOrder } from '@/imports/cmsMappers';
import imgImageEchoesOfSilence from "figma:asset/a5409958413f32bdf92eeac45ef197d30acf2c28.png";
import imgImageGlitchSequence from "figma:asset/21f4302c3696e2024dd4a7fd533af6f2f698dbf5.png";
import imgImageUntitledPoem4 from "figma:asset/57bc5366c02bd9c90da612e59532d473bb4393ed.png";
import imgImageFrequency99 from "figma:asset/6bc0f08c2bcc2194a8c632e68dc542bd14f6d905.png";
import imgImageVoices from "figma:asset/fd6665f963bcc344fca9740d82c288237cb2ce8f.png";

const artworks = [
  { 
    id: 1, 
    title: "Echoes of Silence", 
    artist: "Layla M.", 
    type: "Generative Code", 
    medium: "Digital", 
    year: "2024",
    description: "An algorithmic exploration of silence in the digital age. This piece uses generative noise patterns to visualize the spaces between words in modern communication.",
    img: imgImageEchoesOfSilence, 
    icon: ImageIcon 
  },
  { 
    id: 2, 
    title: "Untitled Poem #4", 
    artist: "Omar K.", 
    type: "Text Fragment", 
    medium: "Poetry", 
    year: "2023",
    description: "A deconstructed poem that challenges the linearity of reading. The text fragments float in a void, inviting the viewer to piece together their own meaning.",
    img: imgImageUntitledPoem4, 
    icon: FileText 
  },
  { 
    id: 3, 
    title: "Frequency 99", 
    artist: "Samir J.", 
    type: "Audio Viz", 
    medium: "Sound", 
    year: "2024",
    description: "Visualizing the unseen frequencies of urban life. This audio-reactive piece maps the soundscape of Cairo's downtown district.",
    img: imgImageFrequency99, 
    icon: Headphones 
  },
  { 
    id: 4, 
    title: "Glitch Sequence", 
    artist: "Noor A.", 
    type: "Video Loop", 
    medium: "Film", 
    year: "2023",
    description: "A study of digital decay. The video loop deliberately introduces data corruption to explore aesthetic imperfections in high-definition media.",
    img: imgImageGlitchSequence, 
    icon: Play 
  },
  { 
    id: 5, 
    title: "Urban Decay", 
    artist: "Karim T.", 
    type: "Collage", 
    medium: "Mixed Media", 
    year: "2022",
    description: "Layers of torn posters, graffiti, and weathered walls. A tactile representation of memory and the passage of time in the city.",
    img: imgImageEchoesOfSilence, 
    icon: ImageIcon 
  },
  { 
    id: 6, 
    title: "Voices", 
    artist: "Hana S.", 
    type: "Ink on Paper", 
    medium: "Calligraphy", 
    year: "2024",
    description: "Traditional calligraphy meets abstract expressionism. The letters lose their semantic meaning to become pure gestural forms.",
    img: imgImageVoices, 
    icon: ImageIcon 
  },
];

export const Gallery = () => {
  const { homePage } = useCms();
  const block = homePage?.gallery;
  const cmsArtworks = block?.artworks;
  const displayArtworks = Array.isArray(cmsArtworks) && cmsArtworks.length
    ? sortByOrder(cmsArtworks).map((artwork, index) => {
        const fallback = artworks[index % artworks.length];
        const mapped = mapArtwork(artwork, index);
        return { ...fallback, ...mapped, img: mapped.img || fallback.img };
      })
    : artworks;
  const [selectedArt, setSelectedArt] = useState<typeof artworks[0] | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedArt) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedArt]);

  return (
    <div className="relative min-h-screen w-full bg-[#F0F0F0] text-[#050505] overflow-hidden">
        {/* Parallax Background Text */}
        <div className="absolute top-20 left-0 w-full overflow-hidden whitespace-nowrap opacity-5 pointer-events-none">
             <motion.h1 
                initial={{ x: 0 }} 
                animate={{ x: "-50%" }} 
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="text-[20rem] font-black leading-none"
            >
                ONE VISION ONE CANVAS ONE VISION ONE CANVAS
            </motion.h1>
        </div>

       <div id="magazine" className="relative z-10 mx-auto max-w-[1920px] px-4 py-32 md:px-10">
          <div className="mb-20 flex flex-col items-start border-b-2 border-black pb-10">
              <h2 className="font-['Syne'] text-[36px] md:text-[64px] font-black uppercase">{block?.title || "The Magazine"}</h2>
              <span className="font-['Aref_Ruqaa'] text-[clamp(3rem,5vw,5rem)] text-[#9DCA59]">{block?.arabic_title || "اللوحة الحية"}</span>
              <p className="mt-4 font-['Cairo'] text-xl max-w-xl">
                  {block?.subtitle || "Visual art, poetry, sound, and film living together without hierarchy."}
              </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {displayArtworks.map((art, i) => (
                <GalleryItem 
                    key={art.id} 
                    art={art} 
                    index={i} 
                    onClick={() => setSelectedArt(art)}
                />
              ))}
          </div>
       </div>

       {/* Detail Modal */}
       <AnimatePresence>
         {selectedArt && (
           <ArtDetailModal key={selectedArt.id} art={selectedArt} onClose={() => setSelectedArt(null)} />
         )}
       </AnimatePresence>
    </div>
  );
};

const GalleryItem = ({ art, index, onClick }: { art: any, index: number, onClick: () => void }) => {
  const [hover, setHover] = useState(false);
  const Icon = art.icon;
  const fallbackImage = artworks[index % artworks.length].img;
  
  return (
    <motion.div
      layoutId={`card-${art.id}`}
      className="relative group flex flex-col h-full cursor-pointer"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1, type: "spring" }}
    >
      <div className="relative overflow-hidden w-full aspect-[3/4] bg-black">
        <motion.img
            layoutId={`img-${art.id}`}
            src={art.img}
            alt={art.title}
            data-cms-src={art.img}
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
            className={`w-full h-full object-cover transition-all duration-1000 ${hover ? 'scale-110 grayscale-0 blur-0' : 'scale-100 grayscale blur-[1px]'}`}
          />
        <div className="absolute inset-0 bg-[#E5E640] mix-blend-multiply opacity-0 transition-opacity duration-300 hover:opacity-20" />
        
        {/* Type Icon Overlay */}
        <div className="absolute top-4 right-4 z-20">
            <div className="bg-[#00000080] backdrop-blur-md p-2 rounded-full text-white">
                <Icon size={20} />
            </div>
        </div>
      </div>
      
      {/* Glitchy Caption */}
      <div className="mt-4 flex flex-col items-start border-t border-[#0000001a] pt-4 pb-2 flex-grow justify-between">
        <motion.h3 
            layoutId={`title-${art.id}`}
            className="font-['Syne'] text-2xl font-bold uppercase hover:text-[#9DCA59] transition-colors cursor-pointer w-full"
        >
            {art.title}
        </motion.h3>
        <div className="flex w-full items-baseline justify-between mt-1">
             <p className="font-mono text-sm font-bold text-black">// {art.artist}</p>
             <span className="font-['Cairo'] text-xs text-gray-500">{art.type}</span>
        </div>
      </div>
    </motion.div>
  );
};

const ArtDetailModal = ({ art, onClose }: { art: any, onClose: () => void }) => {
    const Icon = art.icon;
    const fallbackImage = artworks[0].img;

    return (
        <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-0 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Backdrop */}
            <motion.div 
                className="absolute inset-0 bg-[#0a0a0a]"
                onClick={onClose}
            />

            {/* Content Container */}
            <motion.div 
                layoutId={`card-${art.id}`}
                className="relative z-10 w-full h-full md:max-w-6xl md:h-[85vh] bg-[#111111] text-white flex flex-col md:flex-row overflow-hidden shadow-2xl border border-[#333333]"
            >
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 p-2 bg-black/50 rounded-full hover:bg-[#E5E640] hover:text-black transition-colors"
                >
                    <X size={24} />
                </button>

                {/* Left Side - Image */}
                <div className="w-full md:w-1/2 h-[40vh] md:h-full relative bg-black">
                    <motion.img 
                        layoutId={`img-${art.id}`}
                        src={art.img} 
                        alt={art.title}
                        data-cms-src={art.img}
                        onError={(event) => {
                            event.currentTarget.src = fallbackImage;
                        }}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent opacity-60 md:hidden" />
                </div>

                {/* Right Side - Details */}
                <div className="w-full md:w-1/2 h-full overflow-y-auto p-8 md:p-12 flex flex-col">
                    <style>{`
                        nav { display: none !important; }
                    `}</style>
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-4 text-[#9DCA59]">
                            <Icon size={20} />
                            <span className="font-mono text-sm uppercase tracking-wider">{art.type}</span>
                        </div>
                        
                        <motion.h2 
                            layoutId={`title-${art.id}`}
                            className="font-['Syne'] text-4xl md:text-6xl font-black uppercase leading-[0.9] mb-2"
                        >
                            {art.title}
                        </motion.h2>
                        
                        <div className="flex items-baseline gap-4 mt-4 border-b border-[#333333] pb-6">
                            <span className="font-mono text-xl text-gray-400">// {art.artist}</span>
                            <span className="text-sm text-gray-600">EST. {art.year}</span>
                        </div>
                    </div>

                    <div className="space-y-6 font-['Cairo'] text-lg text-gray-300 leading-relaxed">
                        {(art.summary || art.description) && (
                            <p>
                               {art.summary || art.description}
                            </p>
                        )}
                        {art.description && art.summary && art.description !== art.summary && (
                            <p>
                               {art.description}
                            </p>
                        )}
                    </div>

                    <div className="mt-auto pt-10">
                        <div className="grid grid-cols-2 gap-4 text-sm font-mono text-gray-500 mb-8">
                            <div>
                                <span className="block text-gray-700 text-xs mb-1">Medium</span>
                                {art.medium}
                            </div>
                            <div>
                                <span className="block text-gray-700 text-xs mb-1">Dimensions</span>
                                {art.dimensions || "Variable"}
                            </div>
                            <div>
                                <span className="block text-gray-700 text-xs mb-1">Collection</span>
                                {art.collection_name || "Vol. 1: Origins"}
                            </div>
                            <div>
                                <span className="block text-gray-700 text-xs mb-1">License</span>
                                {art.license || "CC BY-NC-SA 4.0"}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

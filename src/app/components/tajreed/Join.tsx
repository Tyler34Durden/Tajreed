import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Plus, Quote, X } from 'lucide-react';
import { Activities } from './Activities';
import { useCms } from '@/imports/CmsContext';
import { richTextToPlainText, submitApplication, submitReflection } from '@/imports/cms';
import { sortByOrder } from '@/imports/cmsMappers';

type FormState =
  | { status: 'idle' | 'sending' | 'done' }
  | { status: 'error'; message: string };

const FIELD_CLASS =
  "w-full bg-white/5 border border-white/10 text-white p-3 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors placeholder:text-white/20";

const TEXTAREA_CLASS =
  "w-full h-32 bg-white/5 border border-white/10 text-white p-4 font-['Cairo'] focus:outline-none focus:border-[#E5E640] transition-colors resize-none placeholder:text-white/20";

const LABEL_CLASS = 'text-xs uppercase tracking-widest text-white/40 font-mono';

/** Catches bots that fill every field. Real users never see or fill this. */
const Honeypot = () => (
  <input
    type="text"
    name="website"
    tabIndex={-1}
    autoComplete="off"
    aria-hidden="true"
    className="hidden"
  />
);

const FormFeedback = ({ state, doneMessage }: { state: FormState; doneMessage: string }) => {
  if (state.status === 'done') {
    return <p className="font-['Cairo'] text-sm text-[#9DCA59]">{doneMessage}</p>;
  }

  if (state.status === 'error') {
    return <p className="font-['Cairo'] text-sm text-[#FF4444]">{state.message}</p>;
  }

  return null;
};

// Mock Data for Voices
const VOICES = [
  { id: 1, text: "It felt like walking through a memory I never had. A beautiful disorientation.", name: "Sarah K.", role: "Viewer", location: "London" },
  { id: 2, text: "The glitch aesthetics aren't just visual; they speak to the fragmentation of our modern identity.", name: null, role: "Artist", location: null },
  { id: 3, text: "Finally, a space that doesn't demand perfection, but celebrates the raw and the broken.", name: "Omar", role: "Designer", location: "Dubai" },
  { id: 4, text: "I found silence in the noise.", name: "A.M.", role: "Curator", location: "Berlin" },
  { id: 5, text: "Tajreed asks questions it doesn't intend to answer. That is its power.", name: null, role: "Writer", location: null },
  { id: 6, text: "Digital art often feels cold. This felt human.", name: "Elena", role: "Viewer", location: "New York" },
];

export const Join = ({
  onCollaborationsClick,
  onExhibitionsClick,
  onShopClick,
  onNavigate,
}: {
  onCollaborationsClick: () => void;
  onExhibitionsClick: () => void;
  onShopClick: () => void;
  onNavigate?: (href: string) => void;
}) => {
  const { homePage } = useCms();
  const joinData = homePage?.join;
  const cmsReflections = joinData?.reflections;
  const displayVoices = Array.isArray(cmsReflections) && cmsReflections.length
    ? sortByOrder(cmsReflections).map((voice: any, index) => ({
        id: voice.id || index + 1,
        text: voice.text,
        name: voice.name,
        role: voice.role,
        location: voice.location,
      }))
    : VOICES;
  const tags = Array.isArray(joinData?.tags) && joinData.tags.length ? joinData.tags : ["VISUAL", "AUDIO", "TEXT", "CODE"];
  const bodyText = richTextToPlainText(joinData?.body);
  const titleWords = String(joinData?.title || "CONTRIBUTE TO THE NARRATIVE").split(' ');
  const titleLead = titleWords.slice(0, -2).join(' ') || "CONTRIBUTE TO";
  const titleAccent = titleWords.slice(-2).join(' ') || "THE NARRATIVE";
  const [hovered, setHovered] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isReflectionOpen, setIsReflectionOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'write' | 'read'>('read');
  const [workSampleName, setWorkSampleName] = useState('');
  const [applicationState, setApplicationState] = useState<FormState>({ status: 'idle' });
  const [reflectionState, setReflectionState] = useState<FormState>({ status: 'idle' });

  const handleApplicationSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setApplicationState({ status: 'sending' });

    try {
      await submitApplication(new FormData(form));
      setApplicationState({ status: 'done' });
      form.reset();
      setWorkSampleName('');
    } catch (error) {
      setApplicationState({
        status: 'error',
        message: error instanceof Error ? error.message : 'Could not send your application',
      });
    }
  };

  const handleReflectionSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setReflectionState({ status: 'sending' });

    try {
      await submitReflection(new FormData(form));
      setReflectionState({ status: 'done' });
      form.reset();
    } catch (error) {
      setReflectionState({
        status: 'error',
        message: error instanceof Error ? error.message : 'Could not send your reflection',
      });
    }
  };

  // Disable background scrolling when ANY modal is open
  useEffect(() => {
    if (isFormOpen || isReflectionOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isFormOpen, isReflectionOpen]);

  return (
    <div className="flex flex-col w-full bg-[#050505] text-[#F0F0F0] overflow-x-hidden">

      {/* -----------------------------------------------------------
          SECTION 1: ORIGINAL CALL TO ACTION (THE "OPEN CALL")
          ----------------------------------------------------------- */}
      <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 border-b border-white/5">

        {/* Background Decor */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#9DCA59] rounded-full blur-[150px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#E5E640] rounded-full blur-[150px]" />
        </div>

        <div className="z-10 text-center max-w-[90vw] mx-auto space-y-8 md:space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
                <h3 className="font-['Syne'] text-sm sm:text-xl md:text-2xl uppercase tracking-widest text-[#9DCA59] mb-4">{joinData?.eyebrow || "You Are Invited"}</h3>
                <h2 className="font-['Syne'] text-[30px] md:text-6xl lg:text-7xl font-black uppercase leading-[1.1] md:leading-[0.9] break-words hyphens-auto w-full">
                  {titleLead} <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5E640] to-[#9DCA59] block md:inline mt-2 md:mt-0">{titleAccent}</span>
                </h2>
            </motion.div>

            <motion.div
              className="flex flex-col items-center space-y-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
                <p className="font-['Cairo'] text-base sm:text-xl md:text-3xl font-light text-center max-w-2xl text-white/80 px-4">
                    {bodyText || "Submit your profile and work to be featured in Tajreed Magazine. Join the collective canvas."}
                </p>
                <div className="flex flex-wrap justify-center gap-2 sm:gap-4 text-xs sm:text-sm md:text-base font-mono text-white/50">
                    {tags.map((tag: any) => (
                      <span key={String(tag)}>// {String(tag).toUpperCase()}</span>
                    ))}
                </div>
            </motion.div>

            <motion.button
              className="group relative px-8 py-4 md:px-12 md:py-6 bg-white text-black font-['Syne'] text-base sm:text-lg md:text-2xl font-bold uppercase overflow-hidden cursor-pointer w-auto max-w-full"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onClick={() => {
                setApplicationState({ status: 'idle' });
                setIsFormOpen(true);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-4 whitespace-nowrap">
                 {joinData?.cta?.label || "Submit Work"} <ArrowRight className="group-hover:translate-x-2 transition-transform w-4 h-4 md:w-6 md:h-6" />
              </span>
              <motion.div
                  className="absolute inset-0 bg-[#E5E640]"
                  initial={{ x: "-100%" }}
                  animate={{ x: hovered ? "0%" : "-100%" }}
                  transition={{ duration: 0.3 }}
              />
            </motion.button>
        </div>

        <div className="absolute bottom-10 left-0 w-full text-center">
           <motion.p
               whileHover={{ x: 10, color: "#E5E640", fontWeight: 700, transition: { duration: 0.2 } }}
               className="font-['Aref_Ruqaa'] text-2xl text-white/30 cursor-pointer"
           >
               شارك رؤيتك
           </motion.p>
        </div>
      </section>

      <Activities
        onCollaborationsClick={onCollaborationsClick}
        onExhibitionsClick={onExhibitionsClick}
        onShopClick={onShopClick}
        onNavigate={onNavigate}
      />

      {/* -----------------------------------------------------------
          SECTION 2: VOICES FROM THE CANVAS (NEW)
          ----------------------------------------------------------- */}
      <section className="relative w-full py-32 px-6 md:px-20 bg-[#080808]">

          {/* Section Header */}
          <div className="max-w-7xl mx-auto mb-20 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-4 text-[#9DCA59] font-mono text-sm tracking-widest uppercase"
              >
                  The canvas speaks through those who touch it
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-['Syne'] text-4xl md:text-6xl font-bold uppercase text-white mb-8"
              >
                  Voices From <br/> The Canvas
              </motion.h2>
              <motion.div
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.2 }}
                 className="flex flex-col md:flex-row justify-between items-center gap-8"
              >
                  <p className="font-['Cairo'] text-lg text-white/60 max-w-xl font-light">
                      A living mirror of the tajreed collective. Not reviews, but reflections.
                      Every voice adds a new layer to the abstraction.
                  </p>
                  <button
                    onClick={() => {
                      setReflectionState({ status: 'idle' });
                      setIsReflectionOpen(true);
                    }}
                    className="px-8 py-3 border border-white/20 md:hover:border-[#E5E640] md:hover:text-[#E5E640] md:hover:bg-white/5 transition-all duration-300 font-['Syne'] text-sm uppercase tracking-wide flex items-center gap-2"
                  >
                      <Plus size={16} />
                      Reflect on Tajreed
                  </button>
              </motion.div>
          </div>

          {/* Voices Grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayVoices.map((voice, index) => (
                  <motion.div
                    key={voice.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="h-full"
                  >
                    <div className="h-full p-8 bg-white/[0.02] border border-white/5 md:hover:border-[#9DCA59] md:hover:scale-[1.02] md:hover:bg-white/[0.03] transition-all duration-300 flex flex-col justify-between min-h-[200px] will-change-transform transform-gpu">
                      <div>
                          <Quote size={24} className="text-[#E5E640]/50 mb-6" />
                          <p className="font-['Cairo'] text-lg text-white/90 font-light leading-relaxed mb-8">
                              "{voice.text}"
                          </p>
                      </div>
                      <div className="flex items-center gap-4 mt-auto">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-white/10 shrink-0 border border-white/10">
                              <img
                                  src={[
                                      "https://images.unsplash.com/photo-1611262202646-e5cd0dbab4e9?w=150&h=150&fit=crop",
                                      "https://images.unsplash.com/photo-1769521456071-18673908c9b5?w=150&h=150&fit=crop",
                                      "https://images.unsplash.com/photo-1740163183765-8857762836f4?w=150&h=150&fit=crop",
                                      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
                                      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop",
                                      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop"
                                  ][index % 6]}
                                  alt="Voice"
                                  className="w-full h-full object-cover grayscale opacity-80"
                                />
                          </div>
                          <div className="flex flex-col">
                              <div className="font-mono text-xs uppercase tracking-wider text-white/90">
                                  {voice.name || "Anonymous"}
                              </div>
                              <div className="text-[10px] text-white/50 font-light uppercase tracking-wide">
                                  {voice.role || "Voice"} {voice.location && <span className="opacity-50"> — {voice.location}</span>}
                              </div>
                          </div>
                      </div>
                    </div>
                  </motion.div>
              ))}
          </div>

      </section>

      {/* -----------------------------------------------------------
          SUBMISSION FORM MODAL (FEATURED ARTIST)
          ----------------------------------------------------------- */}
      <AnimatePresence>
          {isFormOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 h-[100dvh]">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsFormOpen(false)}
                    className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative w-full h-full md:h-auto md:max-h-[90vh] max-w-2xl bg-[#111] border-x md:border border-white/10 flex flex-col overflow-hidden"
                >
                    {/* Header Fixed */}
                    <div className="p-8 pb-4 relative shrink-0">
                         {/* Decor */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#9DCA59] to-[#E5E640]" />

                         {/* Close Button */}
                        <button
                            onClick={() => setIsFormOpen(false)}
                            className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10 p-2"
                        >
                            <X size={24} />
                        </button>

                        <h3 className="font-['Syne'] text-3xl font-bold uppercase text-white mb-2">Join Tajreed</h3>
                        <p className="font-['Cairo'] text-white/50 font-light">
                            Share your work, profession, and experiences to be featured in the magazine.
                        </p>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">
                        <form className="space-y-6" onSubmit={handleApplicationSubmit}>

                            <Honeypot />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className={LABEL_CLASS}>Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name"
                                        required
                                        className={FIELD_CLASS}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className={LABEL_CLASS}>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="your@email.com"
                                        required
                                        className={FIELD_CLASS}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className={LABEL_CLASS}>Profession</label>
                                    <input
                                        type="text"
                                        name="profession"
                                        placeholder="e.g. Digital Artist, Designer"
                                        required
                                        className={FIELD_CLASS}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className={LABEL_CLASS}>Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        placeholder="City / Country"
                                        className={FIELD_CLASS}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className={LABEL_CLASS}>Portfolio / Social Link</label>
                                <input
                                    type="url"
                                    name="portfolio_url"
                                    placeholder="https://"
                                    className={FIELD_CLASS}
                                />
                            </div>

                            <div>
                                <label className={`${LABEL_CLASS} block mb-2`}>Your Experience &amp; Work Description</label>
                                <textarea
                                    name="description"
                                    placeholder="Tell us about your work, your journey, or your vision..."
                                    className={TEXTAREA_CLASS}
                                    required
                                />
                            </div>

                            {/* Work sample. Accept list and size cap mirror the
                                validation in the Strapi submission controller. */}
                            <div>
                                <label className="border border-dashed border-white/20 bg-white/5 p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/10 transition-colors">
                                    <Plus size={24} className="text-[#9DCA59] mb-2" />
                                    <p className="font-['Cairo'] text-sm text-white/60">
                                        {workSampleName || 'Upload a sample of your work (Image/Video/PDF)'}
                                    </p>
                                    <p className="text-xs text-white/30 mt-1">Optional — max 10MB</p>
                                    <input
                                        type="file"
                                        name="work_sample"
                                        accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,application/pdf"
                                        className="hidden"
                                        onChange={(event) => setWorkSampleName(event.target.files?.[0]?.name || '')}
                                    />
                                </label>
                            </div>

                            <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                                <div className="max-w-xs text-center md:text-left space-y-2">
                                    <p className="text-xs text-white/30">
                                        Your submission will be reviewed for potential features in Tajreed Magazine.
                                    </p>
                                    <FormFeedback
                                        state={applicationState}
                                        doneMessage="Application received. We'll be in touch."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={applicationState.status === 'sending'}
                                    className="w-full md:w-auto px-8 py-3 bg-[#E5E640] text-black font-['Syne'] font-bold uppercase hover:bg-[#cdd039] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {applicationState.status === 'sending' ? 'Sending…' : 'Submit Application'}
                                </button>
                            </div>

                        </form>
                    </div>

                </motion.div>
            </div>
          )}
      </AnimatePresence>

      {/* -----------------------------------------------------------
          REFLECTION FORM MODAL (ADD YOUR VOICE)
          ----------------------------------------------------------- */}
      <AnimatePresence>
          {isReflectionOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 h-[100dvh]">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsReflectionOpen(false)}
                    className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative w-full h-full md:h-auto md:max-h-[90vh] max-w-2xl bg-[#111] border-x md:border border-white/10 flex flex-col overflow-hidden"
                >
                    {/* Header Fixed */}
                    <div className="p-8 pb-4 relative shrink-0">
                         {/* Decor */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#9DCA59] to-[#E5E640]" />

                         {/* Close Button */}
                        <button
                            onClick={() => setIsReflectionOpen(false)}
                            className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-10 p-2"
                        >
                            <X size={24} />
                        </button>

                        <h3 className="font-['Syne'] text-3xl font-bold uppercase text-white mb-2">Reflect on Tajreed</h3>
                        <p className="font-['Cairo'] text-white/50 font-light">
                            Share your thoughts, feelings, or questions. Add your voice to the canvas.
                        </p>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">
                        <form className="space-y-6" onSubmit={handleReflectionSubmit}>

                            <Honeypot />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className={LABEL_CLASS}>Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Your Name (or Anonymous)"
                                        className={FIELD_CLASS}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className={LABEL_CLASS}>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="your@email.com"
                                        required
                                        className={FIELD_CLASS}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className={LABEL_CLASS}>Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        placeholder="City / Country"
                                        className={FIELD_CLASS}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className={LABEL_CLASS}>Profession</label>
                                    <input
                                        type="text"
                                        name="role"
                                        placeholder="e.g. Viewer, Artist"
                                        className={FIELD_CLASS}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className={`${LABEL_CLASS} block mb-2`}>Your Reflection</label>
                                <textarea
                                    name="text"
                                    placeholder="What does Tajreed make you feel? What questions does it raise?"
                                    className={TEXTAREA_CLASS}
                                    required
                                    minLength={10}
                                />
                            </div>

                            <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                                <div className="max-w-xs text-center md:text-left space-y-2">
                                    <p className="text-xs text-white/30">
                                        Your reflection may be displayed in the "Voices From The Canvas" section.
                                    </p>
                                    <FormFeedback
                                        state={reflectionState}
                                        doneMessage="Thank you. Your reflection is awaiting review."
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={reflectionState.status === 'sending'}
                                    className="w-full md:w-auto px-8 py-3 bg-[#E5E640] text-black font-['Syne'] font-bold uppercase hover:bg-[#cdd039] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {reflectionState.status === 'sending' ? 'Sending…' : 'Add Voice'}
                                </button>
                            </div>

                        </form>
                    </div>

                </motion.div>
            </div>
          )}
      </AnimatePresence>

    </div>
  );
};

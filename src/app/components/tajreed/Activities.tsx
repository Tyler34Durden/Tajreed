import React from 'react';
import { motion } from 'motion/react';
import { useCms } from '@/imports/CmsContext';
import { mapActivity, sortByOrder } from '@/imports/cmsMappers';

const activities = [
  { title: "Open Call", desc: "Ongoing submissions for the living archive.", ar: "دعم مستمر" },
  { title: "Collaborations", desc: "Cross-disciplinary pairings and jams.", ar: "تعاون إبداعي" },
  { title: "Exhibitions", desc: "Physical manifestations of the digital.", ar: "معارض فنية" },
  { title: "The Shop", desc: "A raw space of exchange. Discover rare works.", ar: "المتجر" },
  { title: "Community Hub", desc: "Discord servers and dialogue spaces.", ar: "ملتقى مجتمعي" },
];

const getActivityHref = (item: any) => {
  if (item.href) return item.href;

  const title = String(item.title || '').toLowerCase();
  if (title.includes('collaboration')) return '/collaborations';
  if (title.includes('exhibition')) return '/exhibitions';
  if (title.includes('shop') || title.includes('store')) return '/shop';
  return '';
};

interface ActivitiesProps {
  onCollaborationsClick?: () => void;
  onExhibitionsClick?: () => void;
  onShopClick?: () => void;
  onNavigate?: (href: string) => void;
}

export const Activities = ({ onCollaborationsClick, onExhibitionsClick, onShopClick, onNavigate }: ActivitiesProps) => {
  const { homePage } = useCms();
  const cmsActivities = homePage?.activities?.items;
  const displayActivities = Array.isArray(cmsActivities) && cmsActivities.length
    ? sortByOrder(cmsActivities).map(mapActivity)
    : activities;
  const block = homePage?.activities;

  return (
    <div id="initiatives" className="w-full bg-[#050505] py-32 px-4 md:px-20 border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        <div className="flex flex-col justify-between">
           <div>
                <h2 className="font-['Syne'] text-4xl md:text-6xl font-bold text-white mb-4">{block?.title || "INITIATIVES"}</h2>
                <p className="font-['Cairo'] text-xl text-white/60 max-w-md">
                    {block?.subtitle || "Not programs. Not bureaucracy. Just opportunities to connect and create."}
                </p>
           </div>
           <div className="hidden md:block mt-20">
               <motion.span 
                   whileHover={{ x: 10, color: "#E5E640", transition: { duration: 0.2 } }}
                   className="font-['Aref_Ruqaa'] text-9xl text-[#222] select-none cursor-pointer"
               >
                   مبادرات
               </motion.span>
           </div>
        </div>

        <div className="grid gap-10">
            {displayActivities.map((item, index) => (
                <motion.div
                    key={index}
                    onClick={() => {
                        const href = getActivityHref(item);
                        if (href && onNavigate) {
                            onNavigate(href);
                        } else if (href === "/collaborations" && onCollaborationsClick) {
                            onCollaborationsClick();
                        } else if (href === "/exhibitions" && onExhibitionsClick) {
                            onExhibitionsClick();
                        } else if (href === "/shop" && onShopClick) {
                            onShopClick();
                        }
                    }}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 10 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group border-b border-white/20 pb-8 md:hover:border-[#E5E640] transition-colors will-change-transform transform-gpu cursor-pointer"
                >
                    <div className="flex justify-between items-baseline">
                        <h3 className="font-['Syne'] text-3xl text-white md:group-hover:text-[#9DCA59] transition-colors">{item.title}</h3>
                        <span className="font-['Aref_Ruqaa'] text-xl text-white/40 md:group-hover:text-[#E5E640] transition-colors">{item.ar}</span>
                    </div>
                    <p className="mt-2 font-mono text-sm text-gray-500 md:group-hover:text-white transition-colors">{item.desc}</p>
                </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

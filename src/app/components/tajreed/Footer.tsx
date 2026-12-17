import React, { useState } from 'react';
import { motion } from 'motion/react';
import LimeGreen from '@/imports/LimeGreen1';
import BW from '@/imports/BW1';
import { useCms } from '@/imports/CmsContext';
import { richTextToPlainText } from '@/imports/cms';

export const Footer = () => {
  const { siteSetting } = useCms();
  const socialLinks = Array.isArray(siteSetting?.social_links) && siteSetting.social_links.length
    ? siteSetting.social_links
    : [
        { label: 'Instagram', url: '#' },
        { label: 'Twitter', url: '#' },
        { label: 'Contact', url: siteSetting?.contact_email ? `mailto:${siteSetting.contact_email}` : '#' },
      ];
  const footerText = richTextToPlainText(siteSetting?.footer_text);

  return (
    <footer className="flex w-full flex-col items-center justify-center bg-[#050505] py-20 text-[#F0F0F0]/50 mix-blend-difference">
      
      <div className="mb-12">
        <FooterLogo />
      </div>

      <div className="flex gap-8 font-['Syne'] text-sm uppercase tracking-widest">
        {socialLinks.map((link: any) => (
          <motion.a
              key={link.label}
              href={link.url}
              whileHover={{ x: 10, color: "#E5E640", fontWeight: 700, transition: { duration: 0.2 } }}
              className="cursor-pointer"
          >
              {link.label}
          </motion.a>
        ))}
      </div>
      {footerText && (
        <p className="mt-8 max-w-xl px-6 text-center font-['Cairo'] text-sm text-[#F0F0F0]/50">
          {footerText}
        </p>
      )}
      
      <div className="mt-10 flex flex-row items-baseline justify-center gap-4">
        <div className="flex items-baseline gap-2">
            <span className="text-sm">©</span>
            <p className="font-['Aref_Ruqaa'] text-xl">تجريد ٢٠٢٦</p>
        </div>
        <p className="font-['Syne'] text-xs uppercase tracking-wider opacity-60">All Rights Reserved</p>
      </div>
    </footer>
  );
};

const FooterLogo = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            className="relative h-24 w-36 cursor-pointer md:h-32 md:w-48"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
             {/* B&W Logo (Default) */}
            <motion.div 
                className="absolute inset-0 h-full w-full"
                animate={{ opacity: isHovered ? 0 : 1, scale: isHovered ? 0.9 : 1 }}
                transition={{ duration: 0.2 }}
            >
                <BW />
            </motion.div>
            
            {/* Colored Logo (Hover) */}
            <motion.div 
                className="absolute inset-0 h-full w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1.1 : 1, rotate: isHovered ? [0, -5, 5, 0] : 0 }}
                transition={{ duration: 0.2 }}
            >
                <LimeGreen />
            </motion.div>
        </div>
    )
}

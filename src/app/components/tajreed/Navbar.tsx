import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import LimeGreen from '@/imports/LimeGreen1';
import BW from '@/imports/BW1';
import { useCms } from '@/imports/CmsContext';

const navLinks = ['About', 'Members', 'Project', 'Magazine', 'Initiatives', 'Join'];

const menuVariants = {
  initial: { x: "100%" },
  animate: { 
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1],
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  },
  exit: { 
    x: "100%",
    transition: {
      duration: 0.5,
      ease: [0.76, 0, 0.24, 1],
      staggerChildren: 0.05,
      staggerDirection: -1
    }
  }
};

const linkVariants = {
  initial: { y: 40, opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" }
  },
  exit: { 
    y: 40, 
    opacity: 0,
    transition: { duration: 0.3 }
  }
};

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export const Navbar = ({ onNavigate }: NavbarProps) => {
  const { siteSetting } = useCms();
  const displayNavLinks = Array.isArray(siteSetting?.primary_nav) && siteSetting.primary_nav.length
    ? siteSetting.primary_nav.map((item: any) => ({
        ...item,
        href: item.href || item.link || `#${String(item.label || '').toLowerCase()}`,
      }))
    : navLinks.map((label) => ({ label, href: `#${label.toLowerCase()}` }));
  const [hidden, setHidden] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (isMobileOpen) return;
    
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const toggleMenu = () => setIsMobileOpen(!isMobileOpen);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!onNavigate || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      return;
    }

    event.preventDefault();
    onNavigate(href);
    setIsMobileOpen(false);
  };

  const getLinkHref = (href: string) => href.startsWith('#') ? `/${href}` : href;

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-6"
      >
        <div className="mix-blend-difference relative z-50">
           <Logo />
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 mix-blend-difference md:flex">
          {displayNavLinks.map((item) => (
            <a
              key={item.label}
              href={getLinkHref(item.href)}
              onClick={(event) => handleLinkClick(event, item.href)}
              className="font-['Syne'] text-sm font-bold uppercase tracking-widest text-[#F0F0F0] transition-colors hover:text-[#E5E640]"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button 
          onClick={toggleMenu}
          className="relative z-50 flex h-10 w-10 items-center justify-center text-[#F0F0F0] mix-blend-difference md:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 z-[60] flex flex-col justify-center bg-[#0a0a0a] px-6 md:hidden"
          >
            {/* Close Button */}
            <div className="absolute top-4 right-6 flex items-center justify-end">
                <button 
                    onClick={toggleMenu}
                    className="flex h-10 w-10 items-center justify-center text-[#F0F0F0]"
                >
                    <X className="h-6 w-6" />
                </button>
            </div>

            <div className="flex flex-col gap-6">
              {displayNavLinks.map((item) => (
                <motion.a
                  key={item.label}
                  href={getLinkHref(item.href)}
                  onClick={(event) => handleLinkClick(event, item.href)}
                  variants={linkVariants}
                  className="font-['Syne'] text-4xl font-bold uppercase tracking-tight text-[#F0F0F0] hover:text-[#E5E640]"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
            
            {/* Decorative or extra info for mobile menu */}
            <motion.div 
                variants={linkVariants}
                className="mt-12 border-t border-[#F0F0F0]/10 pt-8"
            >
                <p className="font-['Syne'] text-xs text-[#F0F0F0]/50 uppercase tracking-widest">
                    Abstraction | Tajreed
                </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Logo = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            className="relative h-12 w-20 cursor-pointer md:h-16 md:w-24" // Adjusted width to better fit the aspect ratio (approx 400x270 -> 1.5:1)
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

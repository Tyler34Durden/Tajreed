import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from '@/app/components/tajreed/Navbar';
import { Hero } from '@/app/components/tajreed/Hero';
import { AboutSection } from '@/app/components/tajreed/AboutSection';
import { ValuesSection } from '@/app/components/tajreed/ValuesSection';
import { Manifesto } from '@/app/components/tajreed/Manifesto';
import { HorizontalScroll } from '@/app/components/tajreed/HorizontalScroll';
import { FoundingMembers } from '@/app/components/tajreed/FoundingMembers';
import { Gallery } from '@/app/components/tajreed/Gallery';
import { Activities } from '@/app/components/tajreed/Activities';
import { Join } from '@/app/components/tajreed/Join';
import { Footer } from '@/app/components/tajreed/Footer';
import { NoiseOverlay } from '@/app/components/tajreed/NoiseOverlay';
import { CustomCursor } from '@/app/components/tajreed/CustomCursor';
import { Collaborations } from '@/app/components/tajreed/Collaborations';
import { Exhibitions } from '@/app/components/tajreed/Exhibitions';
import { Shop } from '@/app/components/tajreed/Shop';
import '@/styles/fonts.css';

type PageRoute = 'home' | 'collaborations' | 'exhibitions' | 'shop';

const getRouteFromPath = (pathname: string): PageRoute => {
  switch (pathname.replace(/\/$/, '')) {
    case '/collaborations':
      return 'collaborations';
    case '/exhibitions':
      return 'exhibitions';
    case '/shop':
      return 'shop';
    default:
      return 'home';
  }
};

const App = () => {
  const [currentView, setCurrentView] = useState<PageRoute>(() => getRouteFromPath(window.location.pathname));

  const navigateTo = useCallback((href: string) => {
    const isHashOnly = href.startsWith('#');
    const nextUrl = isHashOnly ? `/${href}` : href;

    window.history.pushState({}, '', nextUrl);
    setCurrentView(getRouteFromPath(window.location.pathname));

    window.requestAnimationFrame(() => {
      if (isHashOnly && window.location.hash) {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentView(getRouteFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  useEffect(() => {
    if (currentView === 'home' && window.location.hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'auto' });
      });
    }
  }, [currentView]);

  if (currentView === 'collaborations') {
    return (
      <div className="relative min-h-screen cursor-none bg-[#050505] selection:bg-[#E5E640] selection:text-black">
        <CustomCursor />
        <NoiseOverlay />
        <Navbar onNavigate={navigateTo} />
        <Collaborations onBack={() => navigateTo('/')} />
      </div>
    );
  }

  if (currentView === 'exhibitions') {
    return (
      <div className="relative min-h-screen cursor-none bg-[#050505] selection:bg-[#9DCA59] selection:text-black">
        <CustomCursor />
        <NoiseOverlay />
        <Navbar onNavigate={navigateTo} />
        <Exhibitions onBack={() => navigateTo('/')} />
      </div>
    );
  }

  if (currentView === 'shop') {
    return (
      <div className="relative min-h-screen cursor-none bg-[#0a0a0a] selection:bg-[#E5E640] selection:text-black">
        <CustomCursor />
        <NoiseOverlay />
        <Navbar onNavigate={navigateTo} />
        <Shop onBack={() => navigateTo('/')} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen cursor-none bg-[#050505] selection:bg-[#E5E640] selection:text-black">
      <CustomCursor />
      <NoiseOverlay />
      <Navbar onNavigate={navigateTo} />
      
      <main className="relative z-10 flex flex-col">
        <section id="home">
          <Hero />
        </section>
        
        <section id="about">
          <AboutSection />
        </section>
        
        <ValuesSection />
        
        {/* Negative margins to pull sections together for "bleeding" effect */}
        <div id="manifesto" className="-mt-20 z-20">
            <Manifesto />
        </div>

        <div id="members" className="relative z-25">
            <FoundingMembers />
        </div>
        
        <div id="project" className="-mt-20 z-30">
             <HorizontalScroll />
        </div>

        <div id="gallery" className="-mt-0 z-40">
            <Gallery />
        </div>

        <section id="join">
          <Join
            onNavigate={navigateTo}
            onCollaborationsClick={() => {
              navigateTo('/collaborations');
            }}
            onExhibitionsClick={() => {
              navigateTo('/exhibitions');
            }}
            onShopClick={() => {
              navigateTo('/shop');
            }}
          />
        </section>

        <Footer />
      </main>
    </div>
  );
};

export default App;

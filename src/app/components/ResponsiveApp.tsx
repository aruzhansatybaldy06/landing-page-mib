import { useState, useEffect } from 'react';

// Desktop components
import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { Benefits } from './Benefits';
import { Stats } from './Stats';
import { Speakers } from './Speakers';
import { Schedule } from './Schedule';
import { PetGallery } from './PetGallery';
import { Registration } from './Registration';
import { FAQ } from './FAQ';
import { Partners } from './Partners';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

// Mobile components
import { MobileNavigation } from './MobileNavigation';
import { MobileHero } from './MobileHero';
import { MobileBenefits } from './MobileBenefits';
import { MobileStats } from './MobileStats';
import { MobileSpeakers } from './MobileSpeakers';
import { MobileSchedule } from './MobileSchedule';
import { MobilePetGallery } from './MobilePetGallery';
import { MobileRegistration } from './MobileRegistration';
import { MobileFAQ } from './MobileFAQ';
import { MobileFooter } from './MobileFooter';

export function ResponsiveApp() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div className="min-h-screen bg-white">
        <MobileNavigation />
        <MobileHero />
        <MobileBenefits />
        <MobileStats />
        <MobileSpeakers />
        <MobileSchedule />
        <MobilePetGallery />
        <MobileRegistration />
        <MobileFAQ />
        <Partners />
        <MobileFooter />
        <ScrollToTop />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Benefits />
      <Stats />
      <Speakers />
      <Schedule />
      <PetGallery />
      <Registration />
      <FAQ />
      <Partners />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

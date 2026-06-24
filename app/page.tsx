'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import LiveStats from '@/components/LiveStats';
import VirusPanel from '@/components/VirusPanel';
import DailyTools from '@/components/DailyTools';
import BreathingExercise from '@/components/BreathingExercise';
import MoodTracker from '@/components/MoodTracker';
import Achievements from '@/components/Achievements';
import HealthFeed from '@/components/HealthFeed';
import Footer from '@/components/Footer';
import InstallPrompt from '@/components/InstallPrompt';

const Globe = dynamic(() => import('@/components/Globe'), {
  ssr: false,
  loading: () => null,
});

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Loader visible={!loaded} />
      <SmoothScroll />
      <CustomCursor />
      <Navbar />
      <main id="home" className="relative">
        <Hero>
          <Globe />
        </Hero>
        <LiveStats />
        <VirusPanel />
        <DailyTools />
        <BreathingExercise />
        <MoodTracker />
        <Achievements />
        <HealthFeed />
      </main>
      <Footer />
      <InstallPrompt />
    </>
  );
}

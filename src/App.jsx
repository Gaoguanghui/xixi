import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickNav from './components/QuickNav';
import AboutMe from './components/AboutMe';
import Hometown from './components/Hometown';
import Interests from './components/Interests';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Music, Pause, Play, Volume2 } from 'lucide-react';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const globalAudioRef = useRef(null);
  const hometownAudioRef = useRef(null);
  const [globalEnabled, setGlobalEnabled] = useState(false);
  const [hometownEnabled, setHometownEnabled] = useState(false);
  const [inHometown, setInHometown] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const resumeTargetRef = useRef(null);

  useEffect(() => {
    const hometownEl = document.getElementById('hometown');
    if (!hometownEl) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInHometown(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.12 }
    );

    if (hometownEl) observer.observe(hometownEl);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      const globalAudio = globalAudioRef.current;
      const hometownAudio = hometownAudioRef.current;
      if (!globalAudio || !hometownAudio) return;

      if (document.hidden) {
        if (!globalAudio.paused) {
          resumeTargetRef.current = 'global';
          globalAudio.pause();
        } else if (!hometownAudio.paused) {
          resumeTargetRef.current = 'hometown';
          hometownAudio.pause();
        }
        return;
      }

      const target = resumeTargetRef.current;
      resumeTargetRef.current = null;
      if (!target) return;

      if (target === 'global') {
        if (!globalEnabled || inHometown) return;
        const playPromise = globalAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => setGlobalEnabled(false));
        }
        return;
      }

      if (target === 'hometown') {
        if (!hometownEnabled || !inHometown) return;
        const playPromise = hometownAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => setHometownEnabled(false));
        }
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [globalEnabled, hometownEnabled, inHometown]);

  useEffect(() => {
    if (globalAudioRef.current) globalAudioRef.current.volume = volume;
    if (hometownAudioRef.current) hometownAudioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const globalAudio = globalAudioRef.current;
    const hometownAudio = hometownAudioRef.current;
    if (!globalAudio || !hometownAudio) return;

    if (inHometown) {
      globalAudio.pause();
      if (hometownEnabled) {
        const playPromise = hometownAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => setHometownEnabled(false));
        }
      } else {
        hometownAudio.pause();
      }
      return;
    }

    hometownAudio.pause();
    if (globalEnabled) {
      const playPromise = globalAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => setGlobalEnabled(false));
      }
    } else {
      globalAudio.pause();
    }
  }, [globalEnabled, hometownEnabled, inHometown]);

  useEffect(() => {
    const onGlobalToggle = () => {
      const globalAudio = globalAudioRef.current;
      const hometownAudio = hometownAudioRef.current;
      if (!globalAudio || !hometownAudio) return;

      const next = !globalEnabled;
      setGlobalEnabled(next);

      if (!next) {
        globalAudio.pause();
        return;
      }

      if (document.hidden || inHometown) return;
      hometownAudio.pause();
      const playPromise = globalAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => setGlobalEnabled(false));
      }
    };

    const onHometownToggle = () => {
      const globalAudio = globalAudioRef.current;
      const hometownAudio = hometownAudioRef.current;
      if (!globalAudio || !hometownAudio) return;

      const next = !hometownEnabled;
      setHometownEnabled(next);

      if (!next) {
        hometownAudio.pause();
        return;
      }

      if (document.hidden || !inHometown) return;
      globalAudio.pause();
      const playPromise = hometownAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => setHometownEnabled(false));
      }
    };

    const onPauseAll = () => {
      const globalAudio = globalAudioRef.current;
      const hometownAudio = hometownAudioRef.current;
      if (globalAudio && !globalAudio.paused) {
        resumeTargetRef.current = 'global';
        globalAudio.pause();
      }
      if (hometownAudio && !hometownAudio.paused) {
        resumeTargetRef.current = 'hometown';
        hometownAudio.pause();
      }
    };

    window.addEventListener('bgm-global-toggle', onGlobalToggle);
    window.addEventListener('bgm-hometown-toggle', onHometownToggle);
    window.addEventListener('bgm-pause-all', onPauseAll);
    return () => {
      window.removeEventListener('bgm-global-toggle', onGlobalToggle);
      window.removeEventListener('bgm-hometown-toggle', onHometownToggle);
      window.removeEventListener('bgm-pause-all', onPauseAll);
    };
  }, [globalEnabled, hometownEnabled, inHometown]);

  return (
    <div className="relative min-h-screen bg-[#FFF0F5] selection:bg-[#FFB6C1] selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-[#FF69B4] origin-left z-[60]"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main className="relative overflow-hidden">
        <Hero />
        
        <SectionWrapper>
          <QuickNav />
        </SectionWrapper>
        
        {/* About Me Section with Slide-in Animation Wrapper */}
        <SectionWrapper>
          <AboutMe />
        </SectionWrapper>
        
        {/* Hometown Section */}
        <SectionWrapper>
          <Hometown />
        </SectionWrapper>
        
        {/* Interests Section */}
        <SectionWrapper>
          <Interests />
        </SectionWrapper>
        
        {/* Contact Section */}
        <SectionWrapper>
          <Contact />
        </SectionWrapper>
      </main>
      
      <Footer />

      <audio ref={globalAudioRef} src="/背景音乐.mp3" loop preload="auto" />
      <audio ref={hometownAudioRef} src="/我的家乡背景音乐.mp3" loop preload="auto" />

      <div className="fixed right-5 bottom-5 z-[80]">
        <div className="bg-white/90 backdrop-blur-md border border-[#FFB6C1]/30 shadow-2xl shadow-[#FFB6C1]/20 rounded-[2rem] px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              const globalAudio = globalAudioRef.current;
              const hometownAudio = hometownAudioRef.current;
              if (!globalAudio || !hometownAudio) return;

              const next = !globalEnabled;
              setGlobalEnabled(next);

              if (!next) {
                globalAudio.pause();
                return;
              }

              if (document.hidden || inHometown) return;
              hometownAudio.pause();
              const playPromise = globalAudio.play();
              if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(() => setGlobalEnabled(false));
              }
            }}
            className="w-11 h-11 rounded-full bg-[#FFF0F5] border border-[#FFB6C1]/30 flex items-center justify-center text-[#FF69B4] hover:bg-[#FFB6C1]/20 transition-colors"
            aria-label={globalEnabled ? '暂停背景音乐' : '播放背景音乐'}
          >
            {globalEnabled ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2">
            <Music className="w-4 h-4 text-[#FF69B4]" />
            <span className="text-sm font-bold text-[#FF69B4] whitespace-nowrap">背景音乐</span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-[#FFB6C1]" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-24 accent-[#FF69B4]"
              aria-label="背景音乐音量"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// Global fade-in and slide-up wrapper for sections
const SectionWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default App;

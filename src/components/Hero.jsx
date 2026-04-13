import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
        style={{ 
          backgroundImage: 'url("/封面背景.jpg")',
        }}
      />
      {/* Pink Overlay - adjusted for better readability with the new BG */}
      <div className="absolute inset-0 bg-[#FFB6C1]/20 backdrop-blur-[1px]" />
      
      <div className="relative z-10 text-center text-white px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="w-32 h-32 rounded-full border-4 border-white/50 mx-auto overflow-hidden mb-6 shadow-2xl">
            <img 
              src="/头像.jpg" 
              alt="头像" 
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4 drop-shadow-md">你好，我是笑茜茜</h1>
          <p className="text-xl md:text-2xl font-sans font-light opacity-90 mb-8 tracking-wide">
            一只来自东北的05后大学生
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, backgroundColor: '#FF69B4' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToId('about')}
              className="px-8 py-3 bg-[#FFB6C1] rounded-full font-medium shadow-lg transition-colors"
            >
              了解更多
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToId('experience')}
              className="px-8 py-3 border-2 border-white/50 rounded-full font-medium backdrop-blur-sm transition-colors"
            >
              查看我的经历
            </motion.button>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/80"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-white border-t border-[#FFB6C1]/20">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="text-3xl font-display font-bold text-[#FF69B4]"
        >
          笑茜茜
        </motion.div>
        
        <div className="flex gap-8 text-gray-500 font-medium">
          <a href="#home" className="hover:text-[#FF69B4] transition-colors">主页</a>
          <a href="#about" className="hover:text-[#FF69B4] transition-colors">关于我</a>
          <a href="#hometown" className="hover:text-[#FF69B4] transition-colors">我的家乡</a>
          <a href="#interests" className="hover:text-[#FF69B4] transition-colors">兴趣爱好</a>
          <a href="#contact" className="hover:text-[#FF69B4] transition-colors">联系我</a>
        </div>
        
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span>© 2026 笑茜茜. Made with</span>
          <Heart className="w-4 h-4 text-[#FFB6C1] fill-[#FFB6C1]" />
          <span>in Heilongjiang</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

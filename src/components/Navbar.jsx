import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navItems = [
    { name: '主页', href: '#home' },
    { name: '关于我', href: '#about' },
    { name: '我的家乡', href: '#hometown' },
    { name: '兴趣爱好', href: '#interests' },
    { name: '联系我', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#FFB6C1]/20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="text-2xl font-display font-bold text-[#FF69B4]">笑茜茜</div>
        <div className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.href}
              className="text-[#FF69B4]/80 hover:text-[#FF69B4] transition-colors font-medium"
              whileHover={{ y: -2 }}
            >
              {item.name}
            </motion.a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import React from 'react';
import { motion } from 'framer-motion';
import { User, Map, Heart, MessageCircle, Star } from 'lucide-react';

const NavCard = ({ icon: Icon, title, href, delay }) => (
  <motion.a
    href={href}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    viewport={{ once: true }}
    whileHover={{ y: -5, scale: 1.02 }}
    className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl border border-[#FFB6C1]/30 shadow-lg shadow-[#FFB6C1]/10 flex flex-col items-center gap-3 group"
  >
    <div className="p-4 bg-[#FFF0F5] rounded-2xl group-hover:bg-[#FFB6C1]/20 transition-colors">
      <Icon className="text-[#FF69B4] w-8 h-8" />
    </div>
    <span className="font-bold text-[#FF69B4]">{title}</span>
  </motion.a>
);

const QuickNav = () => {
  const navs = [
    { icon: User, title: '关于我', href: '#about' },
    { icon: Map, title: '我的家乡', href: '#hometown' },
    { icon: Heart, title: '兴趣爱好', href: '#interests' },
    { icon: MessageCircle, title: '联系我', href: '#contact' },
  ];

  const facts = [
    "高能量人群",
    "喜欢尝试新鲜事物",
    "性格活泼开朗，责任心强",
    "挑战自我，永不服输"
  ];

  return (
    <div className="py-24 px-4 max-w-6xl mx-auto relative z-20">
      {/* Quick Nav Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {navs.map((nav, idx) => (
          <NavCard key={idx} {...nav} delay={idx * 0.1} />
        ))}
      </div>

      {/* Quick Facts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white/60 backdrop-blur-md p-8 rounded-[3rem] border border-[#FFB6C1]/20 text-center shadow-xl shadow-[#FFB6C1]/5"
      >
        <h3 className="text-2xl font-bold text-[#FF69B4] mb-8 flex items-center justify-center gap-2">
          <Star className="w-6 h-6 fill-[#FF69B4]" /> 关于我的小事实
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          {facts.map((fact, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="px-6 py-2 bg-[#FFF0F5] border border-[#FFB6C1]/30 text-[#FF69B4] rounded-full font-medium"
            >
              {fact}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default QuickNav;

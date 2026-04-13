import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Snowflake, Map, Star, Compass, Sparkles, X, Music, Play, Pause } from 'lucide-react';

const ImageModal = ({ src, alt, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
  >
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClose}
      className="absolute top-6 right-6 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
    >
      <X className="w-8 h-8" />
    </motion.button>
    <motion.img
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      src={src}
      alt={alt}
      className="max-w-full max-h-full rounded-lg shadow-2xl pointer-events-none"
    />
  </motion.div>
);

const SectionTitle = ({ title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-center mb-12"
  >
    <h3 className="text-3xl font-display font-bold text-[#FF69B4] mb-2">{title}</h3>
    <div className="w-16 h-1 bg-[#FFB6C1] mx-auto rounded-full mb-4" />
    {subtitle && <p className="text-gray-500 font-medium tracking-widest text-sm">{subtitle}</p>}
  </motion.div>
);

const FeatureCard = ({ title, desc, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white p-6 rounded-3xl border border-[#FFB6C1]/10 shadow-lg shadow-[#FFB6C1]/5 text-center flex flex-col items-center group hover:shadow-xl transition-all"
  >
    <div className="p-4 bg-[#FFF0F5] rounded-2xl mb-4 group-hover:bg-[#FFB6C1]/20 transition-colors">
      <Icon className="text-[#FF69B4] w-8 h-8" />
    </div>
    <h4 className="text-xl font-bold text-[#FF69B4] mb-3">{title}</h4>
    <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
  </motion.div>
);

const SpotCard = ({ title, desc, tags, image, onImageClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-[2rem] border border-[#FFB6C1]/10 overflow-hidden shadow-lg shadow-[#FFB6C1]/5 group flex flex-col h-full"
  >
    <div 
      className="aspect-[3/4] bg-[#FFF0F5] relative overflow-hidden shrink-0 cursor-zoom-in"
      onClick={() => onImageClick(image, title)}
    >
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <div className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white scale-0 group-hover:scale-100 transition-transform">
          <Compass className="w-6 h-6" />
        </div>
      </div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h4 className="text-xl font-bold text-[#FF69B4] mb-3">{title}</h4>
      <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-grow">{desc}</p>
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag, idx) => (
          <span key={idx} className="px-3 py-1 bg-[#FFF0F5] text-[#FFB6C1] text-[10px] rounded-full font-bold">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const FoodCard = ({ title, desc, tags, image, onImageClick }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="bg-white p-8 rounded-[2.5rem] border border-[#FFB6C1]/10 shadow-xl shadow-[#FFB6C1]/5 flex flex-col items-center text-center group h-full transition-all hover:shadow-2xl hover:shadow-[#FFB6C1]/10"
  >
    <div 
      className="w-full aspect-[4/3] bg-[#FFF0F5] rounded-[2rem] mb-8 flex items-center justify-center overflow-hidden border border-[#FFB6C1]/5 cursor-zoom-in relative"
      onClick={() => onImageClick(image, title)}
    >
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
        <div className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white scale-0 group-hover:scale-100 transition-transform duration-300">
          <Compass className="w-6 h-6" />
        </div>
        <span className="text-white text-xs font-bold tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">点击查看大图</span>
      </div>
    </div>
    <h4 className="text-2xl font-bold text-[#FF69B4] mb-4">{title}</h4>
    <p className="text-base text-gray-600 leading-relaxed mb-6 flex-grow">{desc}</p>
    <div className="flex flex-wrap justify-center gap-3 mt-auto">
      {tags.map((tag, idx) => (
        <span key={idx} className="px-4 py-1.5 bg-[#FFF0F5] text-[#FFB6C1] text-xs rounded-full font-bold border border-[#FFB6C1]/10">
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
);

const Hometown = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [showBgmHint, setShowBgmHint] = useState(false);
  const [hometownBgmOn, setHometownBgmOn] = useState(false);

  const handleImageClick = (src, alt) => {
    setSelectedImage({ src, alt });
  };

  const features = [
    { title: '黑土粮仓', desc: '宝清是北大荒核心产区，坐拥千万亩良田，是全国知名的“大豆之乡”“水稻之乡”，黑土肥沃，物产丰饶。', icon: Star },
    { title: '湿地明珠', desc: '境内拥有珍宝岛、七星河等国家级湿地保护区，是“中国白鹳之乡”，生态原始，风光壮美。', icon: Snowflake },
    { title: '冰雪之城', desc: '完达山余脉环绕，冬季银装素裹，圣洁摇篮山滑雪场等冰雪资源得天独厚，是东北冰雪游的宝藏目的地。', icon: Snowflake },
    { title: '知青故里', desc: '作为北大荒开发建设的重要阵地，知青小镇留存着完整的知青岁月印记，是红色精神的传承之地。', icon: Map },
  ];

  const spots = [
    { 
      title: '1. 圣洁摇篮山滑雪场', 
      desc: '宝清冬日的冰雪名片，雪道蜿蜒，银装素裹，是体验速度与激情、打卡东北林海雪原风光的绝佳去处。', 
      tags: ['冰雪', '滑雪', '自然风光'],
      image: '/圣洁摇篮山滑雪场.jpg'
    },
    { 
      title: '2. 知青小镇', 
      desc: '复刻知青岁月的红色文旅小镇，复古建筑、老物件与知青文化交融，读懂宝清的奋斗历史与北大荒精神。', 
      tags: ['红色', '历史', '人文'],
      image: '/知青小镇.jpg'
    },
    { 
      title: '3. 翡翠湖', 
      desc: '湖水澄澈如翡翠，山林环绕，是宝清天然的避暑氧吧，春日赏花、夏日露营、秋日赏叶的休闲胜地。', 
      tags: ['自然', '湖泊', '休闲'],
      image: '/翡翠湖.jpg'
    },
    { 
      title: '4. 彩云岭', 
      desc: '漫山花海与巨型风车同框，日出云海相映，是宝清最治愈的田园风光打卡地，四季皆有不同美景。', 
      tags: ['田园', '花海', '日出'],
      image: '/彩云岭.jpg'
    },
  ];

  const foods = [
    { 
      title: '宝清铁锅炖大鹅', 
      desc: '散养笨鹅慢炖，肉质紧实，汤汁浓郁，是宝清人家宴的硬菜，地道东北味的代表。',
      tags: ['东北', '硬菜', '必吃'], 
      image: '/铁锅炖大鹅.jpg' 
    },
    { 
      title: '宝清粘豆包', 
      desc: '纯手工黄米/糯米制作，蘸白糖软糯香甜，是宝清人刻在DNA里的年味，家家户户的冬日必备。',
      tags: ['传统', '主食', '特色'], 
      image: '/粘豆包.jpg' 
    },
    { 
      title: '锅包肉', 
      desc: '酸甜酥脆、外焦里嫩，是东北菜的经典招牌，更是宝清人餐桌上的人气王，一口下去满是家乡的烟火气。',
      tags: ['东北', '经典', '必吃'], 
      image: '/锅包肉.jpg' 
    },
    { 
      title: '杀猪菜', 
      desc: '血肠、白肉、酸菜一锅炖，是宝清东北人家的硬核烟火气，最具东北特色的传统美食。',
      tags: ['东北', '传统', '硬核'], 
      image: '/杀猪菜.jpg' 
    },
  ];

  return (
    <section id="hometown" className="py-24 px-4 bg-[#FFF0F5]/20 font-sans overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[3rem] overflow-hidden mb-24 aspect-[21/9] flex items-center justify-center group cursor-pointer"
          onClick={() => {
            window.dispatchEvent(new Event('bgm-pause-all'));
            window.open('https://v.douyin.com/S3rhmDSJUKI/', '_blank');
          }}
        >
          <img 
            src="/我的家乡首页.jpg" 
            alt="宝清风光" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/30 z-0 group-hover:bg-black/40 transition-colors" />
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              window.dispatchEvent(new Event('bgm-hometown-toggle'));
              setHometownBgmOn((v) => !v);
              setShowBgmHint(true);
              window.setTimeout(() => setShowBgmHint(false), 1600);
            }}
            className="absolute top-6 right-6 z-20 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-white font-bold text-sm flex items-center gap-2 hover:bg-white/30 transition-colors"
            aria-label={hometownBgmOn ? '暂停家乡背景音乐' : '播放家乡背景音乐'}
          >
            <Music className="w-4 h-4" />
            <span className="hidden sm:inline">背景音乐</span>
            {hometownBgmOn ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </motion.button>
          <AnimatePresence>
            {showBgmHint && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute top-20 right-6 z-20 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full text-white text-xs font-bold tracking-widest"
              >
                {hometownBgmOn ? '正在播放家乡BGM' : '点击播放家乡BGM'}
              </motion.div>
            )}
          </AnimatePresence>
          <div className="relative z-10 text-center text-white px-8">
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-4 drop-shadow-lg">我的家乡 - 宝清</h2>
            <p className="text-xl md:text-2xl font-medium tracking-[0.3em] opacity-90 mb-6">黑土 · 湿地 · 冰雪 · 知青故里</p>
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="inline-flex items-center gap-2 px-6 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30 text-sm font-bold"
            >
              <Sparkles className="w-4 h-4" /> 点击观看家乡视频
            </motion.div>
          </div>
        </motion.div>

        {/* 关于宝清 */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-6"
          >
            <SectionTitle title="关于宝清" />
            <div className="space-y-6 text-gray-700 leading-loose text-lg font-medium">
              <p className="indent-8 text-justify">
                宝清县，隶属于黑龙江省双鸭山市，坐落于完达山北麓、三江平原腹地，是北大荒精神的重要传承地，更是一片被黑土滋养、被林海守护的沃土。
              </p>
              <p className="indent-8 text-justify">
                作为一座浸润着知青岁月与北大荒记忆的小城，宝清以其广袤的湿地、壮阔的冰雪、淳朴的民风，勾勒出独属于东北小城的温柔与豪迈。这里既有一望无际的沃野良田，也有原始纯净的自然生态；既有刻满岁月的红色印记，也有热气腾腾的人间烟火。
              </p>
              <p className="indent-8 text-justify">
                对我而言，宝清不仅是一个地理坐标，更是我成长记忆的载体，是无论走到哪里，都会想念的“家”的味道。
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-[450px] shrink-0"
          >
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl group">
              <img 
                src="/hometown-cover.jpg" 
                alt="宝清冬日美景" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    window.dispatchEvent(new Event('bgm-pause-all'));
                    window.open('https://v.douyin.com/1tWUr-oTHzw/', '_blank');
                  }}
                  className="px-6 py-4 bg-white/20 backdrop-blur-md rounded-2xl border border-white/40 text-white font-bold text-base shadow-xl flex flex-col items-center gap-3 hover:bg-white/30 transition-all"
                >
                  <div className="p-2 bg-[#FF69B4]/80 rounded-full">
                    <Compass className="w-6 h-6 text-white" />
                  </div>
                  点击带你一分钟速览宝清
                </motion.button>
              </div>

              <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
                <span className="px-4 py-1 bg-black/30 backdrop-blur-sm rounded-full text-white/80 text-xs font-medium tracking-widest">
                  # 冰雪之乡 · 红色记忆
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 宝清特色 */}
        <div className="mb-32">
          <SectionTitle title="宝清特色" subtitle="黑土粮仓 · 湿地明珠 · 冰雪之城 · 知青故里" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, idx) => (
              <FeatureCard key={idx} {...f} />
            ))}
          </div>
        </div>

        {/* 必去景点 */}
        <div className="mb-32">
          <SectionTitle title="必去景点" subtitle="滑雪场 · 知青小镇 · 翡翠湖 · 彩云岭" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {spots.map((s, idx) => (
              <SpotCard key={idx} {...s} onImageClick={handleImageClick} />
            ))}
          </div>
        </div>

        {/* 宝清美食 */}
        <div className="mb-32">
          <SectionTitle title="宝清美食" subtitle="铁锅炖 · 粘豆包 · 锅包肉 · 杀猪菜" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {foods.map((f, idx) => (
              <FoodCard key={idx} {...f} onImageClick={handleImageClick} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 p-8 bg-[#FFF0F5]/50 rounded-[2.5rem] border-2 border-white shadow-lg text-center relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFB6C1]/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-[#FFB6C1]/20 transition-colors" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#FFB6C1]/10 rounded-full blur-3xl -ml-16 -mb-16 group-hover:bg-[#FFB6C1]/20 transition-colors" />
            <p className="text-[#FF69B4] font-medium flex items-center justify-center gap-3 text-lg">
              <Sparkles className="w-6 h-6 animate-pulse" />
              温馨提示：宝清美食以东北咸香、酸甜口味为主，来游玩一定要尝尝地道的铁锅炖和锅包肉，感受东北人的热情！
            </p>
          </motion.div>
        </div>

        {/* 我的宝清记忆 */}
        <div className="mb-24">
          <SectionTitle title="我的宝清记忆" />
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, rotate: -5 }}
              whileInView={{ opacity: 1, rotate: -2 }}
              viewport={{ once: true }}
              className="w-full lg:w-[450px] shrink-0"
            >
              <div 
                className="bg-white p-6 pb-20 rounded-lg shadow-2xl border border-gray-100 relative group cursor-pointer"
                onClick={() => {
                  window.dispatchEvent(new Event('bgm-pause-all'));
                  window.open('https://b23.tv/lGN7mRA', '_blank');
                }}
              >
                <div className="aspect-square bg-[#FFF0F5] flex items-center justify-center mb-6 overflow-hidden">
                  <img 
                    src="/我的宝清记忆封面图.jpg" 
                    alt="我的宝清记忆" 
                    className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="text-center font-display text-gray-400 italic">
                  # 小城掠影 · 记忆里的风
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    window.dispatchEvent(new Event('bgm-pause-all'));
                    window.open('https://b23.tv/lGN7mRA', '_blank');
                  }}
                  className="mt-6 w-full px-6 py-3 bg-[#FF69B4] text-white rounded-full font-bold shadow-lg shadow-[#FF69B4]/30 hover:bg-[#FF1493] transition-colors"
                >
                  点击带你以第一视角走进我的家乡
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-8"
            >
              <div className="space-y-6 text-gray-700 leading-loose text-lg font-medium">
                <p className="indent-8">
                  我出生在黑龙江宝清，小时候最喜欢的就是跟着家人去彩云岭看风车、去翡翠湖捞小鱼，冬日里在圣洁摇篮山的雪地里撒欢，是我童年最快乐的记忆。
                </p>
                <p className="indent-8">
                  上学后，每天都能吃到姥姥做的锅包肉和铁锅炖，宝清的味道成了我最安心的陪伴。最开心的是放学后和同学去街边吃烤冷面，一口下去全是家乡的烟火气。
                </p>
                <p className="indent-8">
                  现在我在杭州读大学，但每次回家，闻到宝清黑土地的气息、吃到熟悉的锅包肉，就会感到无比的温暖 and 安心。这就是我的家乡，一个让我永远牵挂的地方。
                </p>
              </div>
              
              <div className="relative p-10 bg-[#FFF0F5] rounded-[3rem] border-2 border-white shadow-xl">
                <span className="absolute top-4 left-6 text-4xl text-[#FFB6C1] opacity-50 font-serif">“</span>
                <p className="text-[#FF69B4] text-xl font-display font-bold text-center leading-relaxed">
                  宝清是一座来了就不想走，走了就一定会想念的小城。
                </p>
                <span className="absolute bottom-4 right-6 text-4xl text-[#FFB6C1] opacity-50 font-serif">”</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 结尾互动按钮 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-20"
        >
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 105, 180, 0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              window.dispatchEvent(new Event('bgm-pause-all'));
              window.open('https://v.douyin.com/VqBBp1t3Ro0/', '_blank');
            }}
            className="px-12 py-5 bg-white rounded-full border-2 border-[#FFB6C1] text-[#FF69B4] font-bold text-xl shadow-xl flex items-center gap-4 transition-all relative overflow-hidden group/color"
          >
            {/* Rainbow gradient border effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 via-yellow-400 via-green-400 via-blue-400 to-purple-400 opacity-0 group-hover/color:opacity-20 transition-opacity animate-[spin_6s_linear_infinite]" />
            <div className="p-3 bg-[#FFF0F5] rounded-full relative z-10 group-hover/color:bg-white transition-colors">
              <Sparkles className="w-6 h-6 text-[#FF69B4]" />
            </div>
            <span className="relative z-10">用色轮打开宝清美景</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <ImageModal 
            src={selectedImage.src} 
            alt={selectedImage.alt} 
            onClose={() => setSelectedImage(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hometown;

import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Bike, Drum, Sparkles, Utensils, X, Heart, Camera, Music, HeartHandshake, Compass, ChevronLeft, ChevronRight } from 'lucide-react';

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

const InterestCard = ({ title, desc, icon: Icon, idx, image, onImageClick, buttonText, buttonLink }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: idx * 0.1 }}
    className="bg-white rounded-[2.5rem] border border-[#FFB6C1]/20 shadow-xl shadow-[#FFB6C1]/5 card-shadow-hover group flex flex-col overflow-hidden h-full transition-all hover:shadow-2xl hover:shadow-[#FFB6C1]/10"
  >
    {/* Image Area */}
    <div 
      className="aspect-[4/3] bg-[#FFF0F5] relative overflow-hidden cursor-zoom-in"
      onClick={() => image && onImageClick(image, title)}
    >
      {image ? (
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-[#FFB6C1] opacity-60">
          <Camera className="w-10 h-10 mb-2" />
          <span className="text-xs font-medium italic">图片整理中...</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>

    <div className="p-8 flex flex-col flex-grow">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-[#FFF0F5] rounded-2xl group-hover:bg-[#FFB6C1]/20 transition-colors">
          <Icon className="text-[#FF69B4] w-7 h-7" />
        </div>
        <h3 className="text-2xl font-bold text-[#FF69B4]">{title}</h3>
      </div>
      <p className="text-gray-600 leading-relaxed text-base flex-grow">
        {desc}
      </p>
      {buttonText && buttonLink && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={(e) => {
            e.stopPropagation();
            window.dispatchEvent(new Event('bgm-pause-all'));
            window.open(buttonLink, '_blank');
          }}
          className="mt-6 w-full py-3 bg-[#FFF0F5] text-[#FF69B4] rounded-xl font-bold text-sm hover:bg-[#FFB6C1] hover:text-white transition-colors flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          {buttonText}
        </motion.button>
      )}
    </div>
  </motion.div>
);

const ExploreSliderCard = ({ idx, title, desc, icon: Icon, images, onImageClick }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const currentSrc = safeImages[activeIndex] ?? null;

  useEffect(() => {
    if (isHovering || safeImages.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeImages.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isHovering, safeImages.length]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % safeImages.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1 }}
      className="bg-white rounded-[2.5rem] border border-[#FFB6C1]/20 shadow-xl shadow-[#FFB6C1]/5 card-shadow-hover group flex flex-col overflow-hidden h-full transition-all hover:shadow-2xl hover:shadow-[#FFB6C1]/10"
    >
      <div
        className="relative h-[360px] md:h-[420px] lg:h-[520px] bg-gradient-to-br from-[#FFF0F5] via-white to-[#FFF0F5] overflow-hidden"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div
          className="absolute inset-0 cursor-zoom-in"
          onClick={() => currentSrc && onImageClick(currentSrc, title)}
        >
          <AnimatePresence mode="wait">
            {currentSrc && (
              <motion.img
                key={currentSrc}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                src={currentSrc}
                alt={title}
                className="w-full h-full object-contain"
              />
            )}
          </AnimatePresence>
        </div>

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 hover:bg-black/40 text-white flex items-center justify-center backdrop-blur-md transition-colors"
              aria-label="上一张"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/30 hover:bg-black/40 text-white flex items-center justify-center backdrop-blur-md transition-colors"
              aria-label="下一张"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {safeImages.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {safeImages.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(i);
                }}
                className={`h-2.5 rounded-full transition-all ${
                  i === activeIndex ? 'w-10 bg-[#FF69B4]' : 'w-2.5 bg-white/70 hover:bg-white'
                }`}
                aria-label={`第 ${i + 1} 张`}
              />
            ))}
          </div>
        )}

        <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/25 backdrop-blur-md rounded-full text-white text-xs font-bold tracking-widest">
          幻灯片
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-[#FFF0F5] rounded-2xl group-hover:bg-[#FFB6C1]/20 transition-colors">
            <Icon className="text-[#FF69B4] w-7 h-7" />
          </div>
          <h3 className="text-2xl font-bold text-[#FF69B4]">{title}</h3>
        </div>
        <p className="text-gray-600 leading-relaxed text-base flex-grow">{desc}</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => currentSrc && onImageClick(currentSrc, title)}
          className="mt-6 w-full py-3 bg-[#FFF0F5] text-[#FF69B4] rounded-xl font-bold text-sm hover:bg-[#FFB6C1] hover:text-white transition-colors flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          点击查看全图
        </motion.button>
      </div>
    </motion.div>
  );
};

const FoodItem = ({ title, tags, image, onImageClick }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="bg-white p-6 rounded-[2.5rem] border border-[#FFB6C1]/10 shadow-xl shadow-[#FFB6C1]/5 flex flex-col items-center text-center group h-full"
  >
    <div 
      className="w-full aspect-[16/10] bg-[#FFF0F5] rounded-[2rem] mb-6 flex items-center justify-center overflow-hidden border border-[#FFB6C1]/5 cursor-zoom-in relative"
      onClick={() => onImageClick(image, title)}
    >
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <h4 className="text-lg font-bold text-[#FF69B4] mb-3">{title}</h4>
    <div className="flex flex-wrap justify-center gap-2">
      {tags.map((tag, idx) => (
        <span key={idx} className="text-xs text-gray-500 font-medium">#{tag}</span>
      ))}
    </div>
  </motion.div>
);

const Interests = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageClick = (src, alt) => {
    setSelectedImage({ src, alt });
  };

  const interests = [
    {
      title: '主持朗诵',
      desc: '喜欢主持与朗诵，用声音表达情绪与力量，在舞台上把故事讲给更多人听。',
      icon: Mic,
      image: '/主持朗诵封面.jpg',
      buttonText: '点击观看我的闪光时刻',
      buttonLink: 'https://v.douyin.com/xEFScw18DPA/'
    },
    {
      title: '跳舞',
      desc: '享受舞蹈带来的自由与节奏感，用身体语言表达热爱与自信。',
      icon: Music,
      image: '/跳舞封面.jpg',
      buttonText: '点击观看我的闪光时刻',
      buttonLink: 'https://v.douyin.com/UI9qFdrIYco/'
    },
    {
      title: '表演与拍摄',
      desc: '喜欢表演，也爱用镜头记录生活，把每一次闪光的瞬间都留在画面里。',
      icon: Camera,
      image: '/表演与拍摄封面.jpg',
      buttonText: '点击查看“小演员”经历',
      buttonLink: 'https://v.douyin.com/9Q-YVqjCYms/'
    },
    {
      title: '架子鼓',
      desc: '用节奏释放情绪，在鼓点里找到自由与热爱，让每一个节拍都跳动着青春。',
      icon: Drum,
      image: '/架子鼓.jpg',
    },
    {
      title: '运动',
      desc: '喜欢羽毛球、乒乓球、游泳，享受汗水带来的快乐，保持健康活力的生活状态。',
      icon: Bike,
      image: '/运动.jpg',
    },
    {
      title: '志愿服务与公益',
      desc: '热心参与志愿活动，累计时长120+小时，用行动帮助他人，在奉献中收获成长与感悟。',
      icon: HeartHandshake,
      image: '/志愿服务与公益封面.jpg',
      buttonText: '点击观看我当NPC的经历',
      buttonLink: 'https://v.douyin.com/6PAM3wgxJGk/'
    },
    {
      title: '尝试与探索新鲜事物',
      desc: '喜欢尝试新鲜事物，勇敢去体验、去探索，把每一次“第一次”都变成成长的礼物。（照片待添加）',
      icon: Compass,
      image: null,
    }
  ];

  const exploreSlides = useMemo(
    () => [
      '/幻灯片1.jpg',
      '/幻灯片2.jpg',
      '/幻灯片3.jpg',
      '/幻灯片4.jpg',
      '/幻灯片5.jpg',
      '/幻灯片6.jpg',
      '/幻灯片7.jpg',
      '/幻灯片8.jpg',
      '/幻灯片9.jpg',
      '/幻灯片10.jpg',
      '/幻灯片11.jpg',
      '/幻灯片12.jpg',
      '/幻灯片13.jpg',
      '/幻灯片14.jpg',
      '/幻灯片15.jpg',
      '/幻灯片16.jpg',
    ],
    []
  );

  const foods = [
    { title: '杭师大小厨房', tags: ['在校', '下厨', '记录'], image: '/美食探索1.jpg' },
    { title: '在家亲自下厨', tags: ['家常', '烟火气', '温暖'], image: '/美食探索2.jpg' },
    { title: '我做的菜（1）', tags: ['自制', '用心', '成就感'], image: '/美食探索3.jpg' },
    { title: '我做的菜（2）', tags: ['自制', '分享', '快乐'], image: '/美食探索4.jpg' },
  ];

  return (
    <section id="interests" className="py-24 px-4 bg-[#FFF0F5]/10 font-sans overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FFF0F5] rounded-full text-[#FF69B4] font-medium mb-4 border border-[#FFB6C1]/20">
            <Sparkles className="w-4 h-4" /> 我的色彩
          </div>
          <h2 className="text-4xl font-display font-bold text-[#FF69B4] mb-4">兴趣爱好</h2>
          <div className="w-20 h-1.5 bg-[#FFB6C1] mx-auto rounded-full" />
        </motion.div>

        {/* Existing Interests Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto mb-32">
          {interests.map((interest, idx) => {
            if (interest.title === '尝试与探索新鲜事物') {
              return (
                <div key={idx} className="lg:col-span-3">
                  <ExploreSliderCard
                    idx={idx}
                    title={interest.title}
                    desc={interest.desc.replace('（照片待添加）', '')}
                    icon={interest.icon}
                    images={exploreSlides}
                    onImageClick={handleImageClick}
                  />
                </div>
              );
            }

            return (
              <InterestCard
                key={idx}
                {...interest}
                idx={idx}
                onImageClick={handleImageClick}
              />
            );
          })}
        </div>

        {/* 美食探索板块 */}
        <div className="bg-white rounded-[3rem] p-8 md:p-12 border border-[#FFB6C1]/20 shadow-2xl shadow-[#FFB6C1]/5 mb-32">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-[#FFF0F5] rounded-2xl">
              <Utensils className="text-[#FF69B4] w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-display font-bold text-[#FF69B4]">美食探索</h3>
              <p className="text-[#FFB6C1] text-sm font-medium">吃货的自我修养</p>
            </div>
          </div>

          <div className="space-y-6 text-gray-700 leading-loose text-lg mb-12">
            <p>
              作为一个土生土长的东北姑娘，我对美食有着刻在骨子里的热爱。我喜欢探索家乡的烟火滋味，从铁锅炖到大锅菜，从街头小吃到家乡宴席，每一口都是刻在记忆里的温暖。
            </p>
            <p>
              除了品尝美食，我更热爱亲手下厨。寒假回家后，灶台便成了我最用心的地方。姥姥住院的日子里，我坚持每天买菜做饭，把热乎的饭菜送到病床前。从前都是她把疼爱煮进三餐，如今换我用一粥一饭守护她。待到除夕团圆，我也能从容掌勺，一桌烟火，藏着爱意，也藏着我最踏实的成长。
            </p>
          </div>

          <h4 className="text-xl font-display font-bold text-[#FF69B4] mb-8 flex items-center gap-2">
            <Heart className="w-5 h-5 fill-[#FF69B4]" /> 我的美食推荐：
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {foods.map((food, idx) => (
              <FoodItem key={idx} {...food} onImageClick={handleImageClick} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 bg-[#FFF0F5]/50 rounded-2xl border border-[#FFB6C1]/20 text-center"
          >
            <p className="text-[#FF69B4] font-medium text-sm flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" />
              温馨提示：点击图片可以查看全图哦！
            </p>
          </motion.div>
        </div>

        {/* 结尾总结板块 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-10 md:p-16 bg-gradient-to-br from-white to-[#FFF0F5] rounded-[4rem] border-2 border-[#FFB6C1]/30 shadow-2xl overflow-hidden group"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#FFB6C1]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#FF69B4]/5 rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <h3 className="text-3xl font-display font-bold text-[#FF69B4] mb-10">兴趣爱好让生活更美好</h3>
              <div className="space-y-8">
                <p className="text-gray-700 leading-loose text-lg font-medium">
                  对我而言，兴趣从来不是生活的点缀，而是成长的底气与热爱的底色。在灶台烟火里，我用一粥一饭传递温暖，在锅碗瓢盆间读懂陪伴与成长；在舞台聚光灯下，我以主持朗诵传递声音的力量，用跳舞、表演与小品演绎绽放鲜活的自我；在架子鼓的节奏里，我释放情绪、点燃热爱；在志愿服务中，我以真心赴热爱，用行动传递温暖，在每一次付出中遇见更丰盈的自己。
                </p>
                <p className="text-gray-700 leading-loose text-lg font-medium">
                  这些热爱与尝试，让我在探索中不断成长，在奔赴中成为更完整、更鲜活的人。如果你也有同款热爱，欢迎和我交流，一起在热爱里闪闪发光 ✨
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '#contact'}
                className="mt-12 px-10 py-4 bg-[#FF69B4] text-white rounded-full font-bold shadow-lg shadow-[#FF69B4]/30 hover:bg-[#FF1493] transition-all"
              >
                和我交流兴趣爱好
              </motion.button>
            </div>

            <div className="w-full">
              <div className="bg-white rounded-[3rem] border-2 border-[#FFB6C1]/20 shadow-2xl shadow-[#FFB6C1]/10 overflow-hidden">
                <div className="w-full h-[420px] md:h-[520px] lg:h-[560px] bg-[#FFF0F5] flex items-center justify-center">
                  <img
                    src="/兴趣爱好背景.jpg"
                    alt="兴趣爱好让生活更美好"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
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

export default Interests;

import React from 'react';
import { motion } from 'framer-motion';
import { User, BookOpen, Heart, Sparkles, GraduationCap, MapPin, Cake, Star, Award, Mic, Music, Bike, Trophy } from 'lucide-react';

const SkillBar = ({ name, percent }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1.5">
      <span className="text-[#FF69B4] text-sm font-medium">{name}</span>
      <span className="text-[#FFB6C1] text-xs font-bold">{percent}%</span>
    </div>
    <div className="w-full h-2 bg-[#FFF0F5] rounded-full overflow-hidden border border-[#FFB6C1]/10">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${percent}%` }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-[#FFB6C1] to-[#FF69B4]"
      />
    </div>
  </div>
);

const SkillSection = ({ title, icon: Icon, skills }) => (
  <div className="bg-white p-6 rounded-3xl border border-[#FFB6C1]/10 shadow-lg shadow-[#FFB6C1]/5 card-shadow-hover">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2.5 bg-[#FFF0F5] rounded-xl">
        <Icon className="text-[#FF69B4] w-5 h-5" />
      </div>
      <h4 className="text-lg font-display font-bold text-[#FF69B4]">{title}</h4>
    </div>
    <div className="space-y-1">
      {skills.map((skill, idx) => (
        <SkillBar key={idx} {...skill} />
      ))}
    </div>
  </div>
);

const InfoRow = ({ label, value, note }) => (
  <div className="flex flex-col mb-4 last:mb-0">
    <div className="flex justify-between items-baseline border-b border-[#FFB6C1]/10 pb-2">
      <span className="text-[#FF69B4] font-medium shrink-0">{label}：</span>
      <div className="text-right">
        <span className="text-gray-700 font-medium">{value}</span>
        {note && (
          <div className="text-[10px] text-[#FFB6C1] font-sans mt-0.5 leading-tight opacity-80 italic">
            {note}
          </div>
        )}
      </div>
    </div>
  </div>
);

const AboutMe = () => {
  const lifeSkills = [
    { name: '志愿服务', percent: 90 },
    { name: '执行力max', percent: 90 },
    { name: '沟通协调', percent: 80 },
  ];

  const artSkills = [
    { name: '主持朗诵', percent: 90 },
    { name: '舞蹈', percent: 90 },
    { name: '小品和话剧表演', percent: 90 },
    { name: '模特步走秀', percent: 50 },
    { name: '架子鼓', percent: 50 },
    { name: '刺绣', percent: 50 },
  ];

  const sportSkills = [
    { name: '羽毛球', percent: 50 },
    { name: '乒乓球', percent: 50 },
    { name: '游泳', percent: 50 },
  ];

  const personalityTags = [
    "活泼开朗", "责任心强", "乐观", "活力满满", 
    "高能量人群", "吃货一枚", "选择困难症", 
    "做事认真细心", "有耐心", "追求卓越", "完美执行官"
  ];

  const achievements = [
    {
      title: "学术成就",
      icon: "🎓",
      items: [
        "第三届“钱江杯”全国大学生反走私创作大赛 国家级优秀奖",
        "“星光计划”大学生创新创业训练计划 三等奖",
        "杭州师范大学军训优秀学员且代表发言"
      ]
    },
    {
      title: "项目实践",
      icon: "💼",
      items: [
        "主持/组织多场班级团日活动，统筹团务工作",
        "担任生科院十佳志愿者评选活动主持人",
        "返乡景区NPC志愿者，传播家乡文化"
      ]
    },
    {
      title: "文体特长",
      icon: "🏆",
      items: [
        "杭州师范大学健身操比赛 校级团体一等奖",
        "杭州师范大学运动会拔河项目 校级团体第三名",
        "杭州师范大学军训合唱比赛 校级团体三等奖",
        "北极星朗诵比赛 复赛晋级",
        "大学生职业规划大赛 复赛晋级",
        "军训标兵荣誉称号"
      ]
    },
    {
      title: "团务志愿",
      icon: "❤️",
      items: [
        "班级团支书，以责任心与执行力服务同学",
        "累计志愿时长达120小时，获“返家乡”社会实践“优秀志愿者”的称号",
        "主动带动班级同学参与文体、志愿活动，增强班级凝聚力"
      ]
    },
    {
      title: "社团活动",
      icon: "🎭",
      items: [
        "三拾剧团成员，担任剧目《尤利娅别哭》女主角及剧目负责人",
        "客串小品《墅大招风》角色",
        "参与多场校园文艺演出与舞台表演"
      ]
    }
  ];

  const AchievementCard = ({ icon, title, items, delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-white p-8 rounded-[2rem] border border-[#FFB6C1]/10 shadow-xl shadow-[#FFB6C1]/5"
    >
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-12 h-12 rounded-full bg-[#FFF0F5] flex items-center justify-center text-2xl">
          {icon}
        </div>
        <h4 className="mt-4 text-xl font-display font-bold text-[#FF69B4]">{title}</h4>
      </div>
      <ul className="space-y-2 text-gray-700 leading-relaxed list-disc list-inside">
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </motion.div>
  );

  return (
    <section id="about" className="py-24 px-4 bg-white/50 backdrop-blur-sm font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header (心碎小猫风格) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center mb-20"
        >
          <div className="w-24 h-24 rounded-full border-4 border-[#FFB6C1]/30 p-1 mb-6">
            <img 
              src="/头像.jpg" 
              alt="头像" 
              className="w-full h-full rounded-full object-cover shadow-inner"
            />
          </div>
          
          <h2 className="text-4xl font-display font-bold text-[#FF69B4] mb-4">我是笑茜茜</h2>
          <div className="w-16 h-0.5 bg-[#FFB6C1]/50 mb-4" />
          
          <p className="text-gray-500 font-medium mb-8 tracking-widest">
            杭州师范大学 · 生物科学专业 · 大一学生
          </p>

          <div className="relative px-12 py-6 bg-[#FFF0F5]/50 rounded-2xl border border-[#FFB6C1]/20 max-w-2xl">
            <span className="absolute top-2 left-4 text-3xl text-[#FFB6C1] font-serif opacity-50">“</span>
            <p className="text-[#FF69B4] font-medium leading-relaxed italic">
              相信“热爱可抵岁月漫长”，在尝试与挑战中成长，用声音与行动传递温暖。
            </p>
            <span className="absolute bottom-2 right-4 text-3xl text-[#FFB6C1] font-serif opacity-50">”</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="text-3xl font-display font-bold text-[#FF69B4] mb-4">个人档案</h3>
          <div className="w-20 h-1.5 bg-[#FFB6C1] mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {/* Basic Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-[2rem] border border-[#FFB6C1]/10 shadow-xl shadow-[#FFB6C1]/5 flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-[#FFF0F5] rounded-full flex items-center justify-center mb-6">
              <Cake className="text-[#FF69B4] w-8 h-8" />
            </div>
            <h4 className="text-2xl font-display font-bold text-[#FF69B4] mb-8">基本信息</h4>
            <div className="w-full space-y-2">
              <InfoRow label="姓名" value="肖茜" note="谐音“消息”，希望能给身边人带来好消息" />
              <InfoRow label="年龄" value="18岁" />
              <InfoRow label="星座" value="处女座" />
              <InfoRow label="家乡" value="黑龙江" />
              <InfoRow label="学校" value="杭州师范大学" />
              <InfoRow label="专业" value="生物科学（师范）" />
            </div>
          </motion.div>

          {/* Achievements/Positions Card (Replacing Education) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white p-8 rounded-[2rem] border border-[#FFB6C1]/10 shadow-xl shadow-[#FFB6C1]/5 flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-[#FFF0F5] rounded-full flex items-center justify-center mb-6">
              <Award className="text-[#FF69B4] w-8 h-8" />
            </div>
            <h4 className="text-2xl font-display font-bold text-[#FF69B4] mb-8">现任职务</h4>
            <div className="w-full space-y-6 text-center">
              <div>
                <p className="text-[#FF69B4] font-bold mb-1">生科251班团支书</p>
                <p className="text-sm text-gray-500">负责班级团务与活动组织</p>
              </div>
              <div>
                <p className="text-[#FF69B4] font-bold mb-1">院外联实践部干事</p>
                <p className="text-sm text-gray-500">负责院系外联与社会实践对接</p>
              </div>
              <div className="pt-4 border-t border-[#FFB6C1]/10">
                <p className="text-xs text-gray-400 italic leading-relaxed">
                  在忙碌的校园生活中，我致力于在每一个岗位上发光发热，提升自我，服务同学。
                </p>
              </div>
            </div>
          </motion.div>

          {/* Personality Traits Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-[2rem] border border-[#FFB6C1]/10 shadow-xl shadow-[#FFB6C1]/5 flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-[#FFF0F5] rounded-full flex items-center justify-center mb-6">
              <Star className="text-[#FF69B4] w-8 h-8" />
            </div>
            <h4 className="text-2xl font-display font-bold text-[#FF69B4] mb-8">性格特点</h4>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {personalityTags.map((tag, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-[#FFF0F5] text-[#FF69B4] text-xs font-medium rounded-lg border border-[#FFB6C1]/20"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600 leading-relaxed italic">
                “典型的处女座性格，追求完美，喜欢探索新事物。虽然是理科生，但内心住着一个文艺青年。”
              </p>
            </div>
          </motion.div>
        </div>

        {/* Skills Section */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-display font-bold text-[#FF69B4] mb-4">技能树</h3>
            <div className="w-20 h-1.5 bg-[#FFB6C1] mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <SkillSection title="生活类" icon={Heart} skills={lifeSkills} />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <SkillSection title="文艺类" icon={Mic} skills={artSkills} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <SkillSection title="运动类" icon={Trophy} skills={sportSkills} />
            </motion.div>
          </div>
        </div>
        
        {/* 成就与经历 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="experience"
          className="text-center mt-24 mb-12"
        >
          <h3 className="text-3xl font-display font-bold text-[#FF69B4] mb-4">成就与经历</h3>
          <div className="w-20 h-1.5 bg-[#FFB6C1] mx-auto rounded-full" />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-4">
          {achievements.map((a, idx) => (
            <AchievementCard key={a.title} {...a} delay={idx * 0.1} />
          ))}
        </div>

        {/* 生活哲学 */}
        <div className="mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl font-display font-bold text-[#FF69B4] mb-4">生活哲学</h3>
            <div className="w-20 h-1.5 bg-[#FFB6C1] mx-auto rounded-full" />
          </motion.div>

          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1 space-y-8"
            >
              <div className="space-y-4">
                <p className="text-gray-700 leading-loose text-lg font-medium indent-8">
                  我相信生活就像一场成长的修行，有挑战也有惊喜，重要的是永远保持热忱。认真是生活的底色，完美是对自己的承诺。我用舞台绽放光芒，用责任温暖集体，用专业奔赴理想，以东北女孩的热情与韧劲，在每一件小事里全力以赴，在细节中追求卓越，在坚持中收获成长。
                </p>
                <p className="text-gray-700 leading-loose text-lg font-medium indent-8">
                  作为一名未来的人民教师，我深知教育的本质是一棵树摇动另一棵树。我不仅要成为更优秀的自己，更要以自身的热情与责任，带动班级、影响他人，让每一份微光汇聚成星河，在成长的路上与大家并肩前行。
                </p>
              </div>
              
              <div className="pt-6 border-t border-[#FFB6C1]/20">
                <p className="text-[#FF69B4] text-xl font-display font-bold">
                  我的座右铭是：<span className="text-[#FFB6C1]">“保持热爱，奔赴山海；以心为炬，向阳而行。”</span>
                </p>
              </div>
            </motion.div>

            {/* Avatar & Bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative flex flex-col items-center shrink-0"
            >
              {/* Bubble */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-24 bg-white px-6 py-4 rounded-[2rem] border-2 border-[#FFB6C1]/20 shadow-xl shadow-[#FFB6C1]/10 whitespace-nowrap z-10"
              >
                <span className="text-[#FF69B4] font-bold">✨ 今天也要认真发光呀！</span>
                {/* Bubble Tail */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r-2 border-b-2 border-[#FFB6C1]/20 rotate-45" />
              </motion.div>

              {/* Avatar Circle */}
              <div className="w-48 h-48 rounded-full p-2 bg-gradient-to-tr from-[#FFB6C1] to-[#FF69B4] shadow-2xl">
                <div className="w-full h-full rounded-full border-4 border-white overflow-hidden">
                  <img 
                    src="/头像.jpg"
                    alt="头像" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Decorative Circle */}
              <div className="absolute -z-10 w-64 h-64 rounded-full bg-[#FFF0F5] blur-3xl opacity-60" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

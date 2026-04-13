import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  User, 
  Briefcase, 
  Mail, 
  Github, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  Code, 
  Database, 
  Layout, 
  ChevronRight,
  RefreshCcw,
  Heart,
  Wrench,
  Sparkles
} from 'lucide-react';

// --- Types ---
type Tab = 'home' | 'about' | 'another-me' | 'works';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: Tab, setActiveTab: (tab: Tab) => void }) => {
  const tabs = [
    { id: 'home', label: '首页', icon: Home },
    { id: 'about', label: '关于我', icon: User },
    { id: 'another-me', label: '非官方的我', icon: Sparkles },
    { id: 'works', label: '我的作品', icon: Briefcase },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <nav className="bg-white/80 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 shadow-xl flex items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as Tab)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-brand-blue text-white shadow-lg' 
                : 'text-brand-dark/60 hover:text-brand-dark hover:bg-brand-dark/5'
            }`}
          >
            <tab.icon size={16} />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

const HomePage = ({ onNavigate }: { onNavigate: (tab: Tab) => void }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-32 relative overflow-hidden">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-brand-dark/60 uppercase tracking-[0.3em] text-sm mb-4 font-semibold">
            Me & Myself & I
          </p>
          <h1 className="font-bold text-brand-dark leading-[4] mb-8">
            <span className="text-3xl md:text-4xl">这里是 邢艾琦</span><br />
            <span className="text-xl md:text-2xl text-brand-blue">喜欢您来，不喜欢就祝您早安午安晚安</span>
          </h1>
          <div className="flex flex-wrap gap-4 items-start mt-16 relative z-10">
            <div className="flex flex-col items-start gap-3">
              <button 
                onClick={() => onNavigate('about')}
                className="bg-brand-red text-white px-10 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer"
              >
                关于我
              </button>
              <button 
                onClick={() => onNavigate('another-me')}
                className="bg-white/30 backdrop-blur-sm text-brand-dark/50 px-4 py-2 rounded-full text-xs font-medium shadow-sm hover:bg-white/60 hover:text-brand-dark/70 hover:shadow-md transition-all cursor-pointer border border-white/50"
              >
                非官方的我
              </button>
            </div>
            <button 
              onClick={() => onNavigate('works')}
              className="bg-brand-blue text-white px-10 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-transform cursor-pointer"
            >
              我的作品
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative perspective-1000"
          style={{ perspective: 1000 }}
        >
          <motion.div 
            initial={{ rotateY: 0, rotateZ: 3, scale: 0.8 }}
            animate={{ 
              rotateY: isFlipped ? 180 : 0,
              rotateZ: 3,
              scale: 0.8
            }}
            whileHover={{ rotateZ: 0, scale: 0.8 }}
            transition={{ duration: 0.6 }}
            className="relative inline-block origin-center perspective-1000"
            style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
          >
            {/* Front Face */}
            <div 
              className="relative bg-white/40 backdrop-blur-sm p-4 rounded-3xl shadow-2xl border border-white/30 backface-hidden"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <img 
                src="/i7.jpg" 
                alt="Profile" 
                className="rounded-2xl shadow-inner w-full h-auto max-h-[500px] object-cover pointer-events-none"
              />
              
              <motion.div 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(true);
                }}
                animate={{ rotate: [-12, -24, -12] }}
                transition={{ 
                  duration: 0.5, 
                  repeat: Infinity, 
                  repeatDelay: 2.5,
                  ease: "easeInOut" 
                }}
                className="absolute -top-6 -right-6 bg-brand-red text-white p-4 rounded-2xl shadow-lg cursor-pointer hover:rotate-180 z-50 origin-center"
              >
                <RefreshCcw size={32} />
              </motion.div>
              <div 
                className="absolute -bottom-6 -left-6 bg-brand-blue text-white p-4 rounded-2xl shadow-lg transform rotate-12 z-50"
              >
                <User size={32} />
              </div>
            </div>

            {/* Back Face */}
            <div 
              className="absolute inset-0 bg-white/40 backdrop-blur-sm p-4 rounded-3xl shadow-2xl border border-white/30 backface-hidden flex items-center justify-center" 
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <img 
                src="/i72.png" 
                alt="Profile Back" 
                className="rounded-2xl shadow-inner w-full h-full object-cover pointer-events-none"
              />
              
              <motion.div 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                animate={{ rotate: [-12, -24, -12] }}
                transition={{ 
                  duration: 0.5, 
                  repeat: Infinity, 
                  repeatDelay: 2.5,
                  ease: "easeInOut" 
                }}
                className="absolute -top-6 -right-6 bg-brand-red text-white p-4 rounded-2xl shadow-lg cursor-pointer hover:rotate-180 z-50 origin-center"
              >
                <RefreshCcw size={32} />
              </motion.div>
              <div 
                className="absolute -bottom-6 -left-6 bg-brand-blue text-white p-4 rounded-2xl shadow-lg transform rotate-12 z-50"
              >
                <User size={32} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  const timeline = [
    { year: '未来', title: '先继续做产品吧', company: '咩咩', description: '世界进步太快了！持续学习是巨浪中的船桨！！', current: true },
    { year: '2025.6 - 2025.9', title: '产品经理', company: '美团', description: '负责美团优选展销相关用户体验优化，支持小象超市线下礼品卡售卖与核销' },
    { year: '2025.1 - 2025.4', title: 'AI产品经理', company: '高德地图', description: '从0-1搭建高德AR实景识别与AI智能交互结合的新功能demo，让高德地图的本地生活能力被更多人看到' },
    { year: '2024.10 - 2025.1', title: '纸牌游戏策划', company: '乐信圣文', description: '针对新渠道用户进行牌局分层设计和功能优化，短期留存提升8pp，长期留存提升3pp' },
    { year: '2024.3', title: '研学游戏项目', company: '大唐西市博物馆研学游戏', description: '设计面向8-15岁小朋友的博物馆剧本杀，使用手机游戏与线下展厅AR交互，在游戏中帮助西域朋友游览大唐' },
    { year: '2023 - 2026', title: '建筑学硕士', company: '天津大学 数字化设计工作室', description: '研究方向：交互设计、生成式设计，毕业研究医疗建筑门诊部平面自动化生成。' },
    { year: '2022', title: '建筑设计实习生', company: '上海城乡建筑设计院', description: '体会到现实建筑师的工作与学校的差距，意识到基层建筑师做为画图工对使用者的带来影响微乎其微' },
    { year: '2018 - 2023', title: '建筑学学士', company: '中南大学', description: '建筑学从城市尺度教会我理解人群、把握痛点，从设计中找到解决方案。' },
  ];

  const skills = [
    { category: '官方介绍', items: ['姓名：邢艾琦', '性别：女', '年龄：25', 'MBTI：ENFJ', 'SLOGAN：幸福是平淡生活的附属品'], icon: User },
    { category: '个人技能', items: ['编程：Python, Java', '设计：PS, AI, Figma', '视频：Pr, 剪映, Ae', '建模：Rhino, Blender'], icon: Wrench },
  ];

  const plans = [
    { title: '提交毕业盲审材料', date: '2026.4.20', status: '进行中' },
    { title: '解锁连续自由泳50m', date: '毕业前', desc: '目前连游35m换气跟不上', status: '进行中' },
    { title: '香港旅游', date: '2026五月底', status: '规划中' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-48 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-brand-dark mb-4 relative inline-block">
            关于我
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-brand-red rounded-full"></div>
          </h2>
          <p className="text-brand-dark/60 mt-6 max-w-2xl mx-auto text-lg">
            提升自己，在不稳定的环境中寻找稳定的内心
          </p>
        </motion.div>

        {/* Personal Info / Skills */}
        <section className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-white/40 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <div className="bg-brand-blue/10 w-12 h-12 rounded-2xl flex items-center justify-center text-brand-blue mb-6">
                  <skill.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-brand-dark">{skill.category}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-brand-dark/70 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-brand-red rounded-full mt-2 shrink-0"></div>
                      <span className="flex-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Life Timeline */}
        <section className="mb-32">
          <h3 className="text-3xl font-bold text-brand-dark mb-16 text-center">职业探索路线</h3>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-brand-dark/10"></div>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white/60 backdrop-blur-sm p-6 rounded-3xl border border-white/40 shadow-lg">
                      <span className={`text-sm font-bold ${item.current ? 'text-brand-red' : 'text-brand-blue'} block mb-2`}>
                        {item.year}
                      </span>
                      <h4 className="text-xl font-bold text-brand-dark mb-1">{item.title}</h4>
                      <p className="text-sm text-brand-dark/50 mb-3">{item.company}</p>
                      <p className="text-brand-dark/70 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand-blue border-4 border-brand-mint z-10">
                    {item.current && (
                      <div className="absolute inset-0 rounded-full bg-brand-red animate-ping"></div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Plans */}
        <section>
          <h3 className="text-3xl font-bold text-brand-dark mb-12 text-center">近期计划</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-brand-dark text-white p-8 rounded-3xl flex items-center justify-between group hover:bg-brand-blue transition-colors duration-300 cursor-pointer"
              >
                <div>
                  <span className="text-xs uppercase tracking-widest text-white/50 mb-2 block">{plan.date}</span>
                  <h4 className="text-xl font-bold">{plan.title}</h4>
                  {plan.desc && <p className="text-xs text-white/50 mt-2">{plan.desc}</p>}
                </div>
                <div className="flex flex-col items-end">
                  <span className={`text-[10px] px-2 py-1 rounded-full border border-white/20 ${plan.status === '进行中' ? 'bg-brand-red border-none' : ''}`}>
                    {plan.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const AnotherMePage = () => {
  const timeline = [
    { year: '2021 - 至今', title: '高级前端开发', company: '某知名科技公司', description: '负责核心产品的前端架构设计与开发，主导了多个大型项目的响应式重构。', current: true },
    { year: '2019 - 2021', title: '全栈工程师', company: '初创工作室', description: '负责从数据库设计到前端展示的全流程开发，积累了丰富的全栈实战经验。' },
    { year: '2017 - 2019', title: 'UI/UX 设计师', company: '设计咨询公司', description: '专注于用户体验研究与界面设计，培养了敏锐的视觉审美与交互逻辑。' },
    { year: '2013 - 2017', title: '计算机科学学士', company: '某重点大学', description: '系统学习了计算机基础理论，打下了坚实的编程基础。' },
  ];

  const skills = [
    { category: '官方介绍', items: ['姓名：邢艾琦', '性别：女', '年龄：25', 'MBTI：ENFJ', 'SLOGAN：幸福是平淡生活的附属品'], icon: User },
    { category: '个人技能', items: ['编程：Python, Java', '设计：PS, AI, Figma', '视频：Pr, 剪映, Ae', '建模：Rhino, Blender'], icon: Wrench },
  ];

  const plans = [
    { title: '毕业！', date: '2026.6.30', status: '进行中' },
    { title: '解锁连续自由泳50m', date: '毕业前', desc: '目前连游35m换气跟不上', status: '进行中' },
    { title: '香港旅游', date: '2026五月底', status: '规划中' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-48 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-brand-dark mb-4 relative inline-block">
            非官方的我
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-brand-red rounded-full"></div>
          </h2>
          <p className="text-brand-dark/60 mt-6 max-w-2xl mx-auto text-lg">
            这里记录了我不为人知的一面，或许是深夜的思考，或许是未曾展示的才艺。
          </p>
        </motion.div>
        
        {/* Personal Info / Skills */}
        <section className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-white/40 shadow-xl hover:shadow-2xl transition-shadow"
              >
                <div className="bg-brand-blue/10 w-12 h-12 rounded-2xl flex items-center justify-center text-brand-blue mb-6">
                  <skill.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-brand-dark">{skill.category}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-brand-dark/70 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-brand-red rounded-full mt-2 shrink-0"></div>
                      <span className="flex-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Life Timeline */}
        <section className="mb-32">
          <h3 className="text-3xl font-bold text-brand-dark mb-16 text-center">人生轴线</h3>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-brand-dark/10"></div>
            <div className="space-y-16">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white/60 backdrop-blur-sm p-6 rounded-3xl border border-white/40 shadow-lg">
                      <span className={`text-sm font-bold ${item.current ? 'text-brand-red' : 'text-brand-blue'} block mb-2`}>
                        {item.year}
                      </span>
                      <h4 className="text-xl font-bold text-brand-dark mb-1">{item.title}</h4>
                      <p className="text-sm text-brand-dark/50 mb-3">{item.company}</p>
                      <p className="text-brand-dark/70 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-brand-blue border-4 border-brand-mint z-10">
                    {item.current && (
                      <div className="absolute inset-0 rounded-full bg-brand-red animate-ping"></div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Plans */}
        <section>
          <h3 className="text-3xl font-bold text-brand-dark mb-12 text-center">近期计划</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-brand-dark text-white p-8 rounded-3xl flex items-center justify-between group hover:bg-brand-blue transition-colors duration-300 cursor-pointer"
              >
                <div>
                  <span className="text-xs uppercase tracking-widest text-white/50 mb-2 block">{plan.date}</span>
                  <h4 className="text-xl font-bold">{plan.title}</h4>
                  {plan.desc && <p className="text-xs text-white/50 mt-2">{plan.desc}</p>}
                </div>
                <div className="flex flex-col items-end">
                  <span className={`text-[10px] px-2 py-1 rounded-full border border-white/20 ${plan.status === '进行中' ? 'bg-brand-red border-none' : ''}`}>
                    {plan.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const WorksPage = () => {
  const projects = [
    {
      title: 'XXXXXX',
      description: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      tags: ['XXX', 'XXXXXX', 'XXXXXXXX', 'XXXXXXXXX'],
      image: 'https://picsum.photos/seed/smart/800/600',
      link: '#',
      github: '#'
    },
    {
      title: 'XXXXXXXX',
      description: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      tags: ['XXXXXXX', 'XXXXXXXXXX', 'XXX', 'XXXXXX'],
      image: 'https://picsum.photos/seed/blog/800/600',
      link: '#',
      github: '#'
    },
    {
      title: 'XXXXXXX',
      description: 'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      tags: ['XXXXX', 'XXXXXX', 'XXXX', 'XXXXXXX'],
      image: 'https://picsum.photos/seed/data/800/600',
      link: '#',
      github: '#'
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-48 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-brand-dark mb-4 relative inline-block">
            我的作品
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-brand-red rounded-full"></div>
          </h2>
          <p className="text-brand-dark/60 mt-6 max-w-2xl mx-auto text-lg">
            这里展示了我近期的一些项目实践，涵盖了从前端交互到后端架构的探索。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/60 backdrop-blur-sm rounded-[2rem] overflow-hidden border border-white/40 shadow-xl group hover:shadow-2xl transition-all duration-500 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={project.link} className="bg-white p-3 rounded-full text-brand-dark hover:bg-brand-red hover:text-white transition-colors">
                    <ExternalLink size={20} />
                  </a>
                  <a href={project.github} className="bg-white p-3 rounded-full text-brand-dark hover:bg-brand-blue hover:text-white transition-colors">
                    <Github size={20} />
                  </a>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-brand-blue bg-brand-blue/5 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-4">{project.title}</h3>
                <p className="text-brand-dark/60 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>
                <button className="w-full py-4 rounded-2xl bg-brand-dark text-white font-bold hover:bg-brand-red transition-colors flex items-center justify-center gap-2 group/btn cursor-pointer">
                  XXXX
                  <ChevronRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Theme switching logic based on active tab
    if (activeTab === 'another-me') {
      document.body.classList.add('theme-pink');
    } else {
      document.body.classList.remove('theme-pink');
    }
  }, [activeTab]);

  return (
    <div className="relative min-h-screen">
      {/* Background Waves */}
      <div className="wave-container">
        <div className="wave"></div>
        <div className="wave wave2"></div>
      </div>

      {/* Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Content */}
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === 'home' && <HomePage onNavigate={setActiveTab} />}
            {activeTab === 'about' && <AboutPage />}
            {activeTab === 'another-me' && <AnotherMePage />}
            {activeTab === 'works' && <WorksPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <footer className="fixed top-8 left-8 z-50 hidden md:block">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-brand-dark flex items-center justify-center text-white font-bold">
            i7
          </div>
          <div>
            <h4 className="text-sm font-bold text-brand-dark uppercase tracking-widest">AIQI</h4>
            <div className="flex gap-2 mt-1">

              
            </div>
          </div>
        </div>
      </footer>

      {/* Social Links */}
      <div className="fixed top-8 right-8 z-50 flex gap-4">
        <div className="relative group">
          <div className="absolute right-full top-1/2 -translate-y-1/2 mr-3 px-4 py-2 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            {/* Invisible bridge to prevent tooltip from closing when moving mouse over it */}
            <div className="absolute top-0 -right-4 bottom-0 w-4 bg-transparent"></div>
            <span className="text-sm text-gray-600 font-medium select-text">2831793076@qq.com</span>
            <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white transform rotate-45 border-t border-r border-gray-100"></div>
          </div>
          <button className="w-12 h-12 rounded-full bg-brand-blue text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
            <motion.div
              whileHover={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <Mail size={20} />
            </motion.div>
          </button>
        </div>
      </div>
    </div>
  );
}

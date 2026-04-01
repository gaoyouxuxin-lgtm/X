/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Star, Tent, Compass, Wind, Coffee, ArrowRight, ChevronDown } from 'lucide-react';

// --- Components ---

const Campfire = () => {
  return (
    <div className="relative w-40 h-40 flex items-end justify-center">
      {/* Glow Effect */}
      <motion.div
        className="absolute bottom-8 w-28 h-28 bg-orange-600/40 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <svg viewBox="0 0 100 100" className="w-full h-full relative z-10 overflow-visible">
        {/* Logs */}
        <path d="M 15 85 L 85 85 L 80 95 L 20 95 Z" fill="#2D1A11" />
        <path d="M 25 80 L 75 80 L 70 90 L 30 90 Z" fill="#3E2723" />
        
        {/* Back Flame (Red/Orange) */}
        <motion.path
          d="M 50 10 C 75 40 85 60 65 85 C 55 85 45 85 35 85 C 15 60 25 40 50 10 Z"
          fill="#ea580c"
          style={{ originX: "50%", originY: "85%" }}
          animate={{
            scaleY: [1, 1.15, 0.9, 1.05, 1],
            skewX: [0, -4, 4, -2, 0],
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Mid Flame (Orange/Yellow) */}
        <motion.path
          d="M 50 30 C 65 50 75 65 60 85 C 55 85 45 85 40 85 C 25 65 35 50 50 30 Z"
          fill="#f97316"
          style={{ originX: "50%", originY: "85%" }}
          animate={{
            scaleY: [1, 1.2, 0.85, 1.1, 1],
            skewX: [0, 5, -3, 3, 0],
          }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        />

        {/* Inner Flame (Yellow/White) */}
        <motion.path
          d="M 50 50 C 58 65 62 75 55 85 C 52 85 48 85 45 85 C 38 75 42 65 50 50 Z"
          fill="#fef08a"
          style={{ originX: "50%", originY: "85%" }}
          animate={{
            scaleY: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        />
        
        {/* Sparks */}
        {[...Array(6)].map((_, i) => (
          <motion.circle
            key={i}
            cx={40 + Math.random() * 20}
            cy={80}
            r={1.5}
            fill="#fef08a"
            animate={{
              y: [0, -50 - Math.random() * 50],
              x: [0, (Math.random() - 0.5) * 40],
              opacity: [1, 0],
              scale: [1, 0]
            }}
            transition={{
              duration: 1 + Math.random() * 1.5,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeOut"
            }}
          />
        ))}
      </svg>
    </div>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="font-serif text-2xl tracking-widest text-white flex items-center gap-2">
          <Star className="w-5 h-5 text-orange-500" fill="currentColor" />
          山野星空
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm tracking-widest text-gray-300">
          <a href="#experience" className="hover:text-white transition-colors">体验</a>
          <a href="#accommodations" className="hover:text-white transition-colors">营地</a>
          <a href="#gallery" className="hover:text-white transition-colors">画廊</a>
          <button className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition-all">
            立即预定
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 selection:bg-orange-500/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax feel */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1504280327332-7415f6ce1410?q=80&w=2070&auto=format&fit=crop")',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundAttachment: 'fixed',
          }}
        >
          {/* Gradient Overlay for readability and mood */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#050505]" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center px-6 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6 flex items-center gap-3"
          >
            <span className="h-[1px] w-12 bg-orange-500"></span>
            <span className="text-orange-400 tracking-[0.3em] text-sm font-medium uppercase">Wild & Luxury</span>
            <span className="h-[1px] w-12 bg-orange-500"></span>
          </motion.div>
          
          <motion.h1 
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            逃离喧嚣<br />
            <span className="italic font-light text-gray-300">手可摘星辰</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            在海拔1200米的原始森林中，体验极致的野奢露营。
            让篝火温暖夜晚，让星空治愈心灵。
          </motion.p>

          <motion.button
            className="group relative px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white rounded-full font-medium tracking-widest overflow-hidden transition-all shadow-[0_0_40px_rgba(234,88,12,0.3)] hover:shadow-[0_0_60px_rgba(234,88,12,0.5)] flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <span className="relative z-10">开启周末逃跑计划</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </section>

      {/* The Experience Section */}
      <section id="experience" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">沉浸式自然体验</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">不妥协的舒适，不设限的自然。我们为您准备了完美的荒野栖息地。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              icon: <Star className="w-8 h-8 text-orange-400" />,
              title: "星空穹顶",
              desc: "特制全透明穹顶帐篷，躺在柔软的独立弹簧床垫上，将银河尽收眼底。"
            },
            {
              icon: <Coffee className="w-8 h-8 text-orange-400" />,
              title: "野奢晚宴",
              desc: "米其林主厨定制营地菜单，采用当地当季新鲜食材，在森林长桌旁品味自然。"
            },
            {
              icon: <Wind className="w-8 h-8 text-orange-400" />,
              title: "晨间疗愈",
              desc: "伴随鸟鸣醒来，在百年古树下进行颂钵冥想与瑜伽，洗净都市疲惫。"
            }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              className="p-8 border border-white/5 bg-white/[0.02] rounded-3xl hover:bg-white/[0.04] transition-colors"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-8">
                {feature.icon}
              </div>
              <h3 className="font-serif text-2xl text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Accommodations Section with Split Layout */}
      <section id="accommodations" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              className="relative h-[600px] rounded-3xl overflow-hidden"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1534880606858-29b0e8a24e8d?q=80&w=2070&auto=format&fit=crop" 
                alt="Luxury Glamping Tent" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex gap-4 mb-4">
                  <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs text-white border border-white/10">独立卫浴</span>
                  <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-xs text-white border border-white/10">地暖空调</span>
                </div>
                <h3 className="font-serif text-3xl text-white">云端·全景星空帐篷</h3>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-8">把家搬进森林里</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                我们打破了传统露营的艰苦印象。每一顶帐篷都配备了五星级酒店标准的床品、独立卫浴、冷暖空调以及私人观景露台。
              </p>
              <ul className="space-y-6 mb-12">
                {[
                  "100平米超大私密空间",
                  "Marshall 蓝牙音响 & 极米投影仪",
                  "欧舒丹洗护套装 & 戴森吹风机",
                  "24小时私人管家服务"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="pb-2 border-b border-orange-500 text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-2 uppercase tracking-widest text-sm">
                查看所有房型 <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Campfire Vibe Section */}
      <section className="py-32 relative overflow-hidden flex flex-col items-center justify-center text-center px-6">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="relative z-10 mb-12">
          <Campfire />
        </div>
        
        <motion.div
          className="relative z-10 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">
            "火光闪烁间，<br />我们找回了久违的平静"
          </h2>
          <p className="text-gray-400 text-lg mb-12">
            每晚8点，营地中央的篝火准时燃起。在这里，没有工作群的打扰，只有木柴燃烧的噼啪声、吉他弹唱，以及陌生人之间真诚的碰杯。
          </p>
          <button className="px-10 py-4 bg-white text-black hover:bg-gray-200 rounded-full font-medium tracking-widest transition-colors">
            预定本周末位置
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black pt-20 pb-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="font-serif text-2xl text-white flex items-center gap-2 mb-6">
              <Star className="w-5 h-5 text-orange-500" fill="currentColor" />
              山野星空
            </div>
            <p className="text-gray-500 max-w-sm">
              致力于打造中国顶级的野奢露营体验，让每一次回归自然都成为难忘的艺术之旅。
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6 tracking-widest">探索</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">营地介绍</a></li>
              <li><a href="#" className="hover:text-white transition-colors">房型预定</a></li>
              <li><a href="#" className="hover:text-white transition-colors">周边游玩</a></li>
              <li><a href="#" className="hover:text-white transition-colors">常见问题</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-6 tracking-widest">联系我们</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4" /> 浙江省·安吉县·云上草原旁
              </li>
              <li className="flex items-center gap-3">
                <Tent className="w-4 h-4" /> 400-123-4567
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 text-center md:text-left text-gray-600 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 山野星空高端露营地. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-300 transition-colors">隐私政策</a>
            <a href="#" className="hover:text-gray-300 transition-colors">服务条款</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

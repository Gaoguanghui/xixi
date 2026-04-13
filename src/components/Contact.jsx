import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, Send, Sparkles } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 bg-[#FFF0F5]/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-display font-bold text-[#FF69B4] mb-4">联系我</h2>
          <div className="w-20 h-1.5 bg-[#FFB6C1] mx-auto rounded-full" />
          <p className="mt-6 text-gray-600">很高兴能与你交流，无论是合作还是简单的打招呼！</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="bg-white p-8 rounded-3xl border border-[#FFB6C1]/20 shadow-lg shadow-[#FFB6C1]/5 card-shadow-hover">
              <h3 className="text-2xl font-bold text-[#FF69B4] mb-6">社交媒体</h3>
              <div className="space-y-6">
                <a href="#" className="flex items-center gap-4 text-gray-600 hover:text-[#FF69B4] transition-colors group">
                  <div className="p-3 bg-[#FFF0F5] rounded-xl group-hover:bg-[#FFB6C1]/20">
                    <Mail className="w-6 h-6 text-[#FF69B4]" />
                  </div>
                  <span className="font-medium">微信（手机号）：13613696262</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-gray-600 hover:text-[#FF69B4] transition-colors group">
                  <div className="p-3 bg-[#FFF0F5] rounded-xl group-hover:bg-[#FFB6C1]/20">
                    <Instagram className="w-6 h-6 text-[#FF69B4]" />
                  </div>
                  <span className="font-medium">抖音号：22818951893</span>
                </a>
                <a href="mailto:2267471437@qq.com" className="flex items-center gap-4 text-gray-600 hover:text-[#FF69B4] transition-colors group">
                  <div className="p-3 bg-[#FFF0F5] rounded-xl group-hover:bg-[#FFB6C1]/20">
                    <Mail className="w-6 h-6 text-[#FF69B4]" />
                  </div>
                  <span className="font-medium">邮箱：2267471437@qq.com</span>
                </a>
                <a href="#" className="flex items-center gap-4 text-gray-600 hover:text-[#FF69B4] transition-colors group">
                  <div className="p-3 bg-[#FFF0F5] rounded-xl group-hover:bg-[#FFB6C1]/20">
                    <Sparkles className="w-6 h-6 text-[#FF69B4]" />
                  </div>
                  <span className="font-medium">小红书: 笑茜茜</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl border border-[#FFB6C1]/20 shadow-lg shadow-[#FFB6C1]/5"
          >
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">你的姓名</label>
                <input 
                  type="text" 
                  placeholder="请输入姓名"
                  className="w-full px-5 py-3 rounded-2xl bg-[#FFF0F5]/50 border border-[#FFB6C1]/20 focus:outline-none focus:ring-2 focus:ring-[#FFB6C1]/50 focus:bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">你的邮箱</label>
                <input 
                  type="email" 
                  placeholder="请输入邮箱"
                  className="w-full px-5 py-3 rounded-2xl bg-[#FFF0F5]/50 border border-[#FFB6C1]/20 focus:outline-none focus:ring-2 focus:ring-[#FFB6C1]/50 focus:bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-500 mb-2">留言内容</label>
                <textarea 
                  rows="4" 
                  placeholder="请输入你想对我说的话"
                  className="w-full px-5 py-3 rounded-2xl bg-[#FFF0F5]/50 border border-[#FFB6C1]/20 focus:outline-none focus:ring-2 focus:ring-[#FFB6C1]/50 focus:bg-white transition-all resize-none"
                ></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: '#FF69B4' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-[#FFB6C1] text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-5 h-5" /> 发送消息
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

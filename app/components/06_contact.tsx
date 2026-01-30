'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ContactSection = () => {
  return (
    <section id="contact" className="bg-white py-24 px-4 md:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">지금 바로 <span className="text-gold">VIP 포트폴리오 상담</span>을 신청하세요</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">최고의 전문가가 당신의 자산을 분석하고, 맞춤형 성장 전략을 제시합니다.</p>
        </motion.div>

        <motion.form 
          className="text-left max-w-xl mx-auto space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">성함</label>
            <input type="text" id="name" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition" placeholder="홍길동" />
          </div>
          <div>
            <label htmlFor="contact-info" className="block text-sm font-medium text-gray-700 mb-1">연락처</label>
            <input type="text" id="contact-info" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition" placeholder="010-1234-5678" />
          </div>
          <div>
            <label htmlFor="asset-size" className="block text-sm font-medium text-gray-700 mb-1">운용자산 규모</label>
            <select id="asset-size" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition">
              <option>10억 이상</option>
              <option>30억 이상</option>
              <option>50억 이상</option>
              <option>100억 이상</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">문의 및 상담 내용</label>
            <textarea id="message" rows={5} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition" placeholder="상담받고 싶은 내용을 간략하게 기재해주세요."></textarea>
          </div>
          <div className="text-center pt-4">
            <motion.button 
              type="submit"
              className="bg-gold text-deep-navy font-bold text-lg py-3 px-12 rounded-lg shadow-lg shadow-gold/20 hover:bg-gold/90 transition-all duration-300 transform hover:scale-105"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              상담 신청하기
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;

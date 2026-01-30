'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center text-white text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/main-bg.svg" // Ensure this image is in your public folder
          alt="Financial background"
          layout="fill"
          objectFit="cover"
          quality={100}
          priority
        />
        <div className="absolute inset-0 bg-deep-navy opacity-80"></div>
      </div>
      
      <div className="relative z-10 p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-lg md:text-xl font-semibold text-gold mb-4 tracking-widest">
            CEO & PROFESSIONAL, FOR VVIP
          </h2>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            당신의 성공에 걸맞은<br />
            <span className="text-gold">단 하나의 금융 전략</span>
          </h1>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-10">
            원칙과 논리로 쌓아 올린 자산, 그 이상의 가치를 지키고 불려나갈 시간입니다. <br/>PL자산관리연구소가 당신의 금융 주치의가 되어드리겠습니다.
          </p>
          <motion.button 
            onClick={scrollToContact}
            className="bg-gold text-deep-navy font-bold text-lg py-3 px-10 rounded-lg shadow-lg shadow-gold/20 hover:bg-gold/90 transition-all duration-300 transform hover:scale-105"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            VIP 포트폴리오 상담 신청
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

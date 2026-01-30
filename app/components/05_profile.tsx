'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const ProfileSection = () => {
  return (
    <section className="bg-deep-navy text-white py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        <motion.div 
          className="w-full md:w-1/3 flex-shrink-0"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full overflow-hidden shadow-2xl shadow-gold/20 border-4 border-gold">
            <Image
              src="/profile-pic.svg" 
              alt="CEO Profile Picture"
              layout="fill"
              objectFit="cover"
            />
          </div>
        </motion.div>

        <motion.div 
          className="w-full md:w-2/3 text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">이용재, <span className="text-gold">당신의 금융 주치의</span></h2>
          <p className="text-lg text-gray-400 mb-6 font-semibold">
            (주)골든스트림 자산관리연구소 소장
          </p>
          <div className="border-l-4 border-gold pl-6 space-y-4 text-left">
            <p className="text-gray-300">“자산 관리는 단순히 숫자를 늘리는 게임이 아닙니다. 고객의 삶과 철학을 이해하고, 예측 불가능한 미래에 대비하는 <span className="font-bold text-gold">지혜와 통찰력의 영역</span>입니다.”</p>
            <p className="text-gray-300">저는 지난 10년간 수많은 CEO와 전문직 고객들의 자산을 관리하며 얻은 경험과 원칙을 바탕으로, 당신의 소중한 자산을 가장 안전하고 효율적으로 운용할 것을 약속합니다.</p>
          </div>
          <div className="mt-8 text-left grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div className="font-semibold text-gray-200">- 前) 한국투자증권</div>
            <div className="font-semibold text-gray-200">- 前) 삼성증권</div>
            <div className="font-semibold text-gray-200">- 前) 미래에셋증권</div>
            <div className="font-semibold text-gray-200">- 現) (주)골든스트림 자산관리연구소 소장</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProfileSection;

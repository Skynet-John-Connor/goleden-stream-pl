'use client';

import React from 'react';
import { BarChart, Target, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const HookSection = () => {
  return (
    <section className="bg-white py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">당신의 자산, <span className="text-gold">방치되고 있지는 않습니까?</span></h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            성공적인 비즈니스와 투자 뒤에, 정작 당신의 자산은 체계적인 관리 없이 흩어져 있거나 잘못된 방향으로 가고 있을 수 있습니다. 지금이 바로 전문가의 진단이 필요한 때입니다.
          </p>
        </motion.div>

        <motion.div 
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, staggerChildren: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col items-center">
            <BarChart className="h-12 w-12 text-gold mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">비효율적인 포트폴리오</h3>
            <p className="text-gray-600 text-center">시장 변화에 둔감하고 수익성을 갉아먹는 상품들로 구성되어 있나요?</p>
          </div>
          <div className="flex flex-col items-center">
            <Target className="h-12 w-12 text-gold mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">불분명한 목표</h3>
            <p className="text-gray-600 text-center">명확한 재무 목표 없이 단기적인 수익률에만 집중하고 있지는 않습니까?</p>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="h-12 w-12 text-gold mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">숨겨진 리스크</h3>
            <p className="text-gray-600 text-center">예상치 못한 세금, 정책 변화 등 잠재된 위험에 무방비로 노출되어 있습니다.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HookSection;

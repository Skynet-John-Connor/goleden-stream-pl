'use client';

import React from 'react';
import { Aperture, Briefcase, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const CoreValueSection = () => {
  const values = [
    {
      icon: <Aperture className="h-10 w-10 mb-4 text-gold" />,
      title: '원칙 중심 접근',
      description: '시장의 단기 변동에 흔들리지 않습니다. 데이터와 철저한 분석에 기반한 원칙으로 장기적인 부의 증식을 추구합니다.',
    },
    {
      icon: <Briefcase className="h-10 w-10 mb-4 text-gold" />,
      title: '1:1 맞춤 솔루션',
      description: '천편일률적인 상품 추천이 아닙니다. 당신의 목표, 철학, 상황을 완벽하게 이해하고 최적의 자산 배분 전략을 설계합니다.',
    },
    {
      icon: <TrendingUp className="h-10 w-10 mb-4 text-gold" />,
      title: '지속 가능한 성장',
      description: '단순한 수익률을 넘어, 세대와 시대를 이어갈 수 있는 지속 가능한 자산 구조를 구축하는 것을 최종 목표로 삼습니다.',
    },
  ];

  return (
    <section className="bg-deep-navy text-white py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">PL 자산관리의 <span className="text-gold">핵심 가치</span></h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">우리는 돈을 버는 기술이 아닌, 돈을 지키고 불리는 지혜를 제공합니다.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {values.map((value, index) => (
            <motion.div 
              key={index} 
              className="bg-gray-800/50 p-8 rounded-xl shadow-lg hover:shadow-gold/20 hover:-translate-y-2 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                {value.icon}
                <h3 className="text-2xl font-bold mb-3 text-gold">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValueSection;

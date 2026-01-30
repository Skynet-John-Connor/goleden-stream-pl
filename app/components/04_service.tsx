'use client';

import React from 'react';
import { Building2, LineChart, Umbrella, Repeat } from 'lucide-react';
import { motion } from 'framer-motion';

const ServiceSection = () => {
  const services = [
    {
      icon: <Building2 className="w-12 h-12 text-gold" />,
      title: '법인 자금 운용 컨설팅',
      description: '단기 유동자금부터 중장기 투자금까지, 법인의 목적과 상황에 맞는 최적의 금융 포트폴리오를 구축하여 안정적인 수익 창출을 돕습니다.'
    },
    {
      icon: <LineChart className="w-12 h-12 text-gold" />,
      title: '개인/법인 포트폴리오 리밸런싱',
      description: '시장 상황과 라이프 사이클 변화에 맞춰 정기적으로 포트폴리오를 진단하고 리밸런싱하여 최적의 자산 배분 상태를 유지합니다.'
    },
    {
      icon: <Umbrella className="w-12 h-12 text-gold" />,
      title: '상속/증여 및 절세 전략',
      description: '가업 승계, 증여, 상속 등 복잡한 세금 문제를 명쾌하게 분석하고 합법적인 절세 전략을 통해 다음 세대로의 안정적인 자산 이전을 돕습니다.'
    },
    {
      icon: <Repeat className="w-12 h-12 text-gold" />,
      title: '부동산 및 대체 투자 자문',
      description: '국내외 부동산, PEF, VC 등 전통 자산을 넘어선 대체 투자를 통해 포트폴리오 다각화 및 추가 수익 창출 기회를 제공합니다.'
    },
  ];

  return (
    <section className="bg-white py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-800 mb-4">VVIP 맞춤 <span className="text-gold">금융 솔루션</span></h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">당신의 성공을 지키고 키워나갈 PL 자산관리연구소의 핵심 솔루션입니다.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-lg p-8 transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-6 flex justify-center">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed text-center">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;

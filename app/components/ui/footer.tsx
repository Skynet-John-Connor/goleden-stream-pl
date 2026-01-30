import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-deep-navy text-gray-400 py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-bold text-lg text-gold mb-4">PL ASSET MANAGEMENT</p>
        <p className="text-sm mb-2">
          (주)골든스트림 자산관리연구소 | 소장: 이용재
        </p>
        <p className="text-sm mb-2">
          주소: 서울특별시 강남구 테헤란로 410, 12층 (대치동, 금강타워)
        </p>
        <p className="text-sm mb-6">
          <a href="mailto:example@example.com" className="hover:text-gold transition-colors">Email: contact@pl-asset.com</a> | 
          <a href="tel:+82-10-0000-0000" className="hover:text-gold transition-colors"> Phone: 010-1234-5678</a>
        </p>
        <p className="text-xs">&copy; {new Date().getFullYear()} PL Asset Management. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

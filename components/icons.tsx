
import React from 'react';

export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

export const MinusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
  </svg>
);

export const CakeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H4.5A1.5 1.5 0 013 19.5v-8.25a1.5 1.5 0 01.42-1.023l7.5-7.5a1.5 1.5 0 012.12 0l7.5 7.5A1.5 1.5 0 0121 11.25z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 18.75a3 3 0 01-3-3 3 3 0 013-3 3 3 0 013 3 3 3 0 01-3 3z" />
  </svg>
);

export const ShoppingCartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c.51 0 .962-.343 1.087-.835l1.823-6.44a1.125 1.125 0 0 0-.11-1.152l-2.434-3.65a1.125 1.125 0 0 0-.916-.583H5.625a1.125 1.125 0 0 0-.916.583L2.25 6.75M7.5 14.25 6 17.25m8.25-3L15 17.25m-3.75-3h-1.5m1.5 3h-1.5m-6.375 0h11.25" />
    </svg>
);

export const UsersIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962A3.75 3.75 0 0 1 12 15a3.75 3.75 0 0 1 3.75 3.75m-3.75 0h-7.5a3.75 3.75 0 0 1-3.75-3.75V15m11.25 3.75v-6.342A3.75 3.75 0 0 0 16.5 6a3.75 3.75 0 0 0-3.75-3.75m-3.75 0A3.75 3.75 0 0 0 9 6v6.342A3.75 3.75 0 0 0 12.75 16.5m-6.75-6.342a3.75 3.75 0 0 1 3.75-3.75h.008v.008h-.008v-.008Zm4.5 0a3.75 3.75 0 0 1 3.75-3.75h.008v.008h-.008v-.008Z" />
    </svg>
);

export const XMarkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

export const ClipboardDocumentListIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 12 2.25a2.251 2.251 0 0 1 1.75.715m-1.75.715h5.8m-5.8 0a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V6.108c0-.336-.028-.667-.08-1.002Z" />
  </svg>
);

export const EnvelopeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
);

export const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-labelledby="logoTitle logoDesc">
      <title id="logoTitle">Home 33°C Handmade Dessert Logo</title>
      <desc id="logoDesc">一個包含房屋插圖的 LOGO，周圍環繞著「HOME 33°C」和「HANDMADE DESSERT」文字。</desc>
      <style>{`
        .logo-text {
          font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
          font-size: 14px;
          letter-spacing: 4px;
          fill: currentColor;
          font-weight: 300;
        }
        .logo-subtext {
            font-family: 'Avenir Next', 'Helvetica Neue', sans-serif;
          font-size: 6px;
          letter-spacing: 1px;
          fill: currentColor;
          font-weight: 400;
        }
      `}</style>
      <defs>
        <path id="topCircle" fill="none" d="M 30,100 A 70,70 0 1 1 170,100" />
        <path id="bottomCircle" fill="none" d="M 30,100 A 70,70 0 0 0 170,100" />
      </defs>
  
      {/* Circular Text */}
      <text className="logo-text">
        <textPath href="#topCircle" startOffset="50%" textAnchor="middle">HOME 33°C</textPath>
      </text>
      <text className="logo-text" style={{ letterSpacing: '2.5px' }}>
        <textPath href="#bottomCircle" startOffset="50%" textAnchor="middle">HANDMADE DESSERT</textPath>
      </text>
  
      {/* Dots */}
      <circle cx="48" cy="74" r="1.5" fill="#EADBC8" />
      <circle cx="152" cy="74" r="1.5" fill="#EADBC8" />
  
      {/* House structure */}
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 78 85 L 100 60 L 122 85 V 125 H 78 Z" />
        {/* Window */}
        <path d="M 92 90 H 108 V 100 H 92 Z M 92 95 H 108 M 100 90 V 100" strokeWidth="1" />
        {/* Door */}
        <path d="M 94 108 H 106 V 125 H 94 Z M 94 113 H 106 M 96 115 L 104 123 M 104 115 L 96 123" strokeWidth="1" />
      </g>
      
      {/* Heart */}
      <path d="M99.9,74.5 C98.4,72.2 96,72.2 96,74.5 C96,77 99.9,79 99.9,79 C99.9,79 104,77 104,74.5 C104,72.2 101.4,72.2 99.9,74.5Z" fill="#EADBC8" stroke="none"/>
  
      {/* EST. 2023 */}
      <text x="100" y="132" textAnchor="middle" className="logo-subtext">
        EST. 2023
      </text>
  
      {/* Flowers */}
      <g transform="translate(78 125)">
        {/* Left */}
        <path d="M 0 0 C 5 -10, 10 -10, 15 0" stroke="#a7c957" fill="none" strokeWidth="1"/>
        <path d="M 7.5 -5 C 10 -15, 15 -15, 20 -5" stroke="#a7c957" fill="none" strokeWidth="1"/>
        <circle cx="3" cy="-3" r="3" fill="#f8edeb" stroke="#e0afa0" strokeWidth="0.5"/>
        <circle cx="12" cy="-5" r="3" fill="#f8edeb" stroke="#e0afa0" strokeWidth="0.5"/>
        <circle cx="18" cy="-8" r="3" fill="#f8edeb" stroke="#e0afa0" strokeWidth="0.5"/>
      </g>
      <g transform="translate(122 125) scale(-1, 1)">
        {/* Right */}
        <path d="M 0 0 C 5 -10, 10 -10, 15 0" stroke="#a7c957" fill="none" strokeWidth="1"/>
        <path d="M 7.5 -5 C 10 -15, 15 -15, 20 -5" stroke="#a7c957" fill="none" strokeWidth="1"/>
        <circle cx="3" cy="-3" r="3" fill="#f8edeb" stroke="#e0afa0" strokeWidth="0.5"/>
        <circle cx="12" cy="-5" r="3" fill="#f8edeb" stroke="#e0afa0" strokeWidth="0.5"/>
        <circle cx="18" cy="-8" r="3" fill="#f8edeb" stroke="#e0afa0" strokeWidth="0.5"/>
      </g>
    </svg>
  );

export const Cog6ToothIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.008 1.11-1.226a21.683 21.683 0 0 1 2.592 0c.55.218 1.02.684 1.11 1.226.09.542-.01 1.09-.32 1.565a12.118 12.118 0 0 1-1.62 1.956c-.44.44-.94 1.01-1.42 1.73a6.75 6.75 0 0 1-1.24 1.583 12.038 12.038 0 0 0-1.4 1.43c-.41.43-.8.86-1.12 1.28a11.96 11.96 0 0 0-.63 1.282c-.17.38-.28.79-.32 1.21a12.033 12.033 0 0 0 .63 5.926c.18.52.5.99 1 1.35a6.75 6.75 0 0 0 1.92.93c.42.12.86.19 1.3.19.44 0 .88-.07 1.3-.19.98-.28 1.63-.89 1.93-1.42.3-.53.48-1.1.53-1.68a12.033 12.033 0 0 0-.15-4.232c-.1-.58-.3-1.16-.58-1.71a11.96 11.96 0 0 0-1.1-1.92c-.32-.42-.7-.85-1.12-1.28-.48-.5-.98-1.02-1.4-1.43a6.75 6.75 0 0 1-1.24-1.583c-.48-.5-.9-1.03-1.22-1.62a12.118 12.118 0 0 1-1.62-1.956c-.31-.475-.41-1.023-.32-1.565Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    </svg>
);

export const ArrowUpTrayIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
    </svg>
);

export const InformationCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
    </svg>
);

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || 'w-6 h-6'}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
);

import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
        Генератор Промтов «Искра»
      </h1>
      <p className="text-gray-400 mt-2 text-sm md:text-base">
        Превратите Ваш Рассказ в Визуальный Шедевр
      </p>
    </header>
  );
};

export default Header;
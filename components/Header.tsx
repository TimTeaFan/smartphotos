
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center">
      <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
        Nano Banana Image Editor
      </h1>
      <p className="mt-2 text-lg text-medium-text">
        Powered by Gemini 2.5 Flash Image
      </p>
    </header>
  );
};

export default Header;

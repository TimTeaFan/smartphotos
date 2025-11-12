
import React from 'react';

interface ResultDisplayProps {
  imageUrl: string;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `edited-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-dark-card p-8 rounded-lg border border-dark-border animate-fade-in text-center">
      <h2 className="text-2xl font-bold mb-4">Your Image is Ready!</h2>
      <div className="mb-6 border-4 border-dark-border rounded-lg overflow-hidden">
        <img src={imageUrl} alt="Generated result" className="w-full h-auto object-contain" />
      </div>
      <div className="flex flex-col sm:flex-row-reverse gap-4">
        <button
          onClick={handleDownload}
          className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-brand-primary text-base font-medium text-white hover:bg-brand-primary/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary focus:ring-offset-dark-card transition-colors"
        >
          Download Image
        </button>
        <button
          onClick={onReset}
          className="w-full inline-flex justify-center rounded-md border border-dark-border shadow-sm px-4 py-2 bg-gray-700 text-base font-medium text-light-text hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-dark-card transition-colors"
        >
          Start Over
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;

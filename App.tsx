
import React, { useState, useCallback } from 'react';
import type { UseCase } from './types';
import { USE_CASES } from './constants';
import Header from './components/Header';
import UseCaseSelector from './components/UseCaseSelector';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import Spinner from './components/Spinner';
import { editImage } from './services/geminiService';

type Step = 'select' | 'upload' | 'result';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('select');
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase | null>(null);
  const [resultImageUrl, setResultImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleUseCaseSelect = useCallback((useCase: UseCase) => {
    setSelectedUseCase(useCase);
    setStep('upload');
    setError(null);
  }, []);

  const handleGenerate = useCallback(async (images: File[]) => {
    if (!selectedUseCase || images.length < 2) {
      setError('Please upload all required images.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setResultImageUrl(null);

    try {
      const generatedImageUrl = await editImage(selectedUseCase, images);
      setResultImageUrl(generatedImageUrl);
      setStep('result');
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating the image. Please check the console and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedUseCase]);

  const handleBack = useCallback(() => {
    setStep('select');
    setSelectedUseCase(null);
    setError(null);
  }, []);

  const handleReset = useCallback(() => {
    setStep('select');
    setSelectedUseCase(null);
    setResultImageUrl(null);
    setIsLoading(false);
    setError(null);
  }, []);

  const renderStepContent = () => {
    switch (step) {
      case 'select':
        return <UseCaseSelector useCases={USE_CASES} onSelect={handleUseCaseSelect} />;
      case 'upload':
        return selectedUseCase && <ImageUploader useCase={selectedUseCase} onSubmit={handleGenerate} onBack={handleBack} />;
      case 'result':
        return resultImageUrl && <ResultDisplay imageUrl={resultImageUrl} onReset={handleReset} />;
      default:
        return null;
    }
  };
  
  const getStepDescription = () => {
    switch (step) {
        case 'select': return 'Step 1 of 3: Choose an editing task';
        case 'upload': return 'Step 2 of 3: Upload your photos';
        case 'result': return 'Step 3 of 3: Download your result';
        default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg font-sans flex flex-col items-center p-4 sm:p-6 md:p-8">
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex flex-col items-center justify-center z-50">
          <Spinner />
          <p className="text-light-text text-xl mt-4 animate-pulse">Nano Banana is working its magic...</p>
        </div>
      )}
      <Header />
      <main className="w-full max-w-5xl mx-auto mt-8 flex flex-col items-center">
        <div className="w-full text-center mb-8">
          <p className="text-lg text-brand-secondary font-semibold">{getStepDescription()}</p>
          {error && <p className="text-red-400 bg-red-900/50 p-3 mt-4 rounded-md">{error}</p>}
        </div>
        <div className="w-full">
            {renderStepContent()}
        </div>
      </main>
    </div>
  );
};

export default App;

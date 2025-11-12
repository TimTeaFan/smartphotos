
import React, { useState, useRef, ChangeEvent } from 'react';
import type { UseCase } from '../types';
import { PhotoIcon } from './icons/PhotoIcon';

interface ImageUploaderProps {
  useCase: UseCase;
  onSubmit: (images: File[]) => void;
  onBack: () => void;
}

const ImageFileUploader: React.FC<{ label: string; onFileSelect: (file: File) => void; id: string }> = ({ label, onFileSelect, id }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            onFileSelect(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="w-full">
            <label htmlFor={id} className="block text-sm font-medium text-medium-text mb-2">{label}</label>
            <div 
                className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dark-border border-dashed rounded-md cursor-pointer hover:border-brand-primary transition-colors"
                onClick={() => fileInputRef.current?.click()}
            >
                <div className="space-y-1 text-center">
                    {preview ? (
                        <img src={preview} alt="Preview" className="mx-auto h-32 w-auto object-contain rounded-md" />
                    ) : (
                        <PhotoIcon />
                    )}
                    <div className="flex text-sm text-gray-400">
                        <p className="pl-1">{fileName || 'Click to upload a file'}</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 10MB</p>
                </div>
            </div>
             <input
                id={id}
                name={id}
                type="file"
                className="sr-only"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/png, image/jpeg, image/webp"
            />
        </div>
    );
};

const ImageUploader: React.FC<ImageUploaderProps> = ({ useCase, onSubmit, onBack }) => {
    const [files, setFiles] = useState<(File | null)[]>(new Array(useCase.imageLabels.length).fill(null));

    const handleFileSelect = (file: File, index: number) => {
        setFiles(prev => {
            const newFiles = [...prev];
            newFiles[index] = file;
            return newFiles;
        });
    };
    
    const allFilesUploaded = files.every(file => file !== null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (allFilesUploaded) {
            onSubmit(files.filter(f => f !== null) as File[]);
        }
    };

  return (
    <div className="w-full max-w-2xl mx-auto bg-dark-card p-8 rounded-lg border border-dark-border animate-fade-in">
      <h2 className="text-2xl font-bold text-center mb-2">{useCase.title}</h2>
      <p className="text-medium-text text-center mb-6">{useCase.description}</p>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
            {useCase.imageLabels.map((label, index) => (
                <ImageFileUploader key={index} id={`file-upload-${index}`} label={label} onFileSelect={(file) => handleFileSelect(file, index)} />
            ))}
        </div>
        
        <div className="mt-8 flex flex-col sm:flex-row-reverse gap-4">
            <button
                type="submit"
                disabled={!allFilesUploaded}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-brand-primary text-base font-medium text-white hover:bg-brand-primary/80 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary focus:ring-offset-dark-card disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
            >
                Generate Image
            </button>
            <button
                type="button"
                onClick={onBack}
                className="w-full inline-flex justify-center rounded-md border border-dark-border shadow-sm px-4 py-2 bg-gray-700 text-base font-medium text-light-text hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-dark-card transition-colors"
            >
                Back
            </button>
        </div>
      </form>
    </div>
  );
};

export default ImageUploader;

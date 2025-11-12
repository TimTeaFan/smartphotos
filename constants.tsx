
import React from 'react';
import type { UseCase } from './types';

const PersonAddIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
    </svg>
);

const SmileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export const USE_CASES: UseCase[] = [
  {
    id: 'include-person',
    title: 'Include Person in Photo',
    description: 'Add a person from a separate photo into a group picture, making it look natural.',
    icon: <PersonAddIcon />,
    imageLabels: ['Group Photo', 'Person to Add'],
    prompt: 'Take the person from the second image and seamlessly integrate them into the first image with the group. Make the lighting, shadows, and overall composition look natural as if they were there originally.'
  },
  {
    id: 'make-smile-better',
    title: 'Enhance a Smile',
    description: 'Use a reference photo to improve a person\'s smile and expression in another picture.',
    icon: <SmileIcon />,
    imageLabels: ['Main Photo', 'Reference Photo (smiling)'],
    prompt: 'In the first image, find the person who matches the person in the second image. Using the second image as a high-quality reference, replace their face in the first image to give them a better smile and ensure their eyes are open. The final edit must look photorealistic and blend perfectly with the original photo\'s lighting and quality.'
  }
];

/**
 * SVG Icons
 */
export const PersonAddIcon = `
<svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
    <path stroke-linecap="round" stroke-linejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
</svg>
`;

export const SmileIcon = `
<svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
    <path stroke-linecap="round" stroke-linejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
</svg>
`;

export const PhotoIcon = `
<svg xmlns="http://www.w3.org/2000/svg" class="w-12 h-12 text-medium-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
    <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
</svg>
`;

/**
 * Use case definitions
 */
export const USE_CASES = [
  {
    id: 'include-person',
    title: 'Include Person in Photo',
    description: 'Add a person from a separate photo into a group picture, making it look natural.',
    icon: PersonAddIcon,
    imageLabels: ['Group Photo', 'Person to Add'],
    prompt: 'Take the person from the second image and seamlessly integrate them into the first image with the group. Make the lighting, shadows, and overall composition look natural as if they were there originally.'
  },
  {
    id: 'make-smile-better',
    title: 'Enhance a Smile',
    description: 'Use a reference photo to improve a person\'s smile and expression in another picture.',
    icon: SmileIcon,
    imageLabels: ['Main Photo', 'Reference Photo (smiling)'],
    prompt: 'In the first image, find the person who matches the person in the second image. Using the second image as a high-quality reference, replace their face in the first image to give them a better smile and ensure their eyes are open. The final edit must look photorealistic and blend perfectly with the original photo\'s lighting and quality.'
  }
];

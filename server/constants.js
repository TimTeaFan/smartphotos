/**
 * Use case definitions for the image editor
 */
export const USE_CASES = [
  {
    id: 'include-person',
    title: 'Include Person in Photo',
    description: 'Add a person from a separate photo into a group picture, making it look natural.',
    imageLabels: ['Group Photo', 'Person to Add'],
    prompt: 'Take the person from the second image and seamlessly integrate them into the first image with the group. Make the lighting, shadows, and overall composition look natural as if they were there originally.'
  },
  {
    id: 'make-smile-better',
    title: 'Enhance a Smile',
    description: 'Use a reference photo to improve a person\'s smile and expression in another picture.',
    imageLabels: ['Main Photo', 'Reference Photo (smiling)'],
    prompt: 'In the first image, find the person who matches the person in the second image. Using the second image as a high-quality reference, replace their face in the first image to give them a better smile and ensure their eyes are open. The final edit must look photorealistic and blend perfectly with the original photo\'s lighting and quality.'
  }
];

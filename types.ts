// FIX: Import React to provide the React namespace for React.ReactNode
import React from 'react';

export type UseCaseId = 'include-person' | 'make-smile-better';

export interface UseCase {
  id: UseCaseId;
  title: string;
  description: string;
  icon: React.ReactNode;
  imageLabels: string[];
  prompt: string;
}

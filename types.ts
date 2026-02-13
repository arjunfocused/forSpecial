import React from 'react';

export interface StoryMilestone {
  date: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export interface GalleryImage {
  url: string;
  caption: string;
  rotation: string; // Tailwind rotation class for messy pile look
}

export interface Dream {
  title: string;
  description: string;
}
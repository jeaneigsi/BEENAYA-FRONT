import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Stat {
  value: string;
  label: string;
}

export enum SectionId {
  HERO = 'hero',
  FEATURES = 'features',
  VISUALIZER = 'visualizer',
  WORKFLOW = 'workflow',
  PRICING = 'pricing',
}
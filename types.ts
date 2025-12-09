import React from 'react';

export interface NavItem {
  label: string;
  path: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: number;
  title: string;
  description: string;
  date: string;
  category: string;
}

export interface RoadmapItem {
  quarter: string;
  year: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming';
}

export interface JobPosting {
  id: number;
  title: string;
  description: string;
  department: string;
  location: string;
  type: string;
}
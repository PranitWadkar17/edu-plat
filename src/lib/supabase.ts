/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  xp: number;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
};

export type Lesson = {
  id: string;
  course_id: string;
  title: string;
  content: string;
  video_url: string | null;
  order_index: number;
};

export type Quiz = {
  id: string;
  course_id: string;
  title: string;
  questions: {
    question: string;
    options: string[];
    correctIndex: number;
  }[];
};

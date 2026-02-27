
export type Language = 'EN' | 'PT' | 'DE' | 'ES' | 'IT';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: { [key in Language]: string };
  date: string;
  tags: string[];
  images: string[];
}

export interface Experiment {
  id: string;
  title: { [key in Language]: string };
  image: string;
  description: { [key in Language]: string };
}

export interface Product {
  id: string;
  name: { [key in Language]: string };
  price: number;
  description: { [key in Language]: string };
  image: string;
  technique: { [key in Language]: string };
  year: string;
  edition: string;
}

export interface CartItem extends Omit<Product, 'name' | 'description' | 'technique'> {
  name: string;
  description: string;
  technique: string;
  quantity: number;
}

export enum ViewState {
  WORK = 'WORK',
  INFO = 'INFO',
  RESEARCH = 'RESEARCH',
  TRIALS = 'TRIALS',
  SHOP = 'SHOP',
  CONTACT = 'CONTACT',
  GEMINI_EDITOR = 'GEMINI_EDITOR'
}

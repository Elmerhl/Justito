export interface TranslatedText {
  es: string;
  en: string;
  pt: string;
  qu: string;
  [key: string]: string;
}

export interface Category {
  id: string;
  name: TranslatedText;
}

export interface Ingredient {
  name: string | TranslatedText;
  amount: number;
  unit: string;
}

export interface Dish {
  id: string;
  name: TranslatedText;
  description: TranslatedText;
  categoryId: string;
  defaultPortions: number;
  image: string;
  ingredients: Ingredient[];
  steps: (string | TranslatedText)[];
  videoUrl: string;
  videoCredit?: string;
  department: string; // Nuevo campo para filtrar por departamento
}

export interface Suggestion {
  id: string;
  name: TranslatedText;
  description: TranslatedText;
  image: string;
  votosSi?: number;
  votosNo?: number;
}
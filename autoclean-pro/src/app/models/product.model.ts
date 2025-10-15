export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'lavagem' | 'acabamento' | 'interior' | 'acessorios';
  inStock: boolean;
  createdAt: Date;
}

export type ProductCategory = 'lavagem' | 'acabamento' | 'interior' | 'acessorios';

export const PRODUCT_CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: 'lavagem', label: 'Lavagem' },
  { value: 'acabamento', label: 'Acabamento' },
  { value: 'interior', label: 'Interior' },
  { value: 'acessorios', label: 'Acessórios' }
];

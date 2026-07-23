export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: Category;
  description?: string;
  image?: string;
  popular?: boolean;
}

export type Category = 
  | 'Kopi' 
  | 'Hot/Ice' 
  | 'Lainnya' 
  | 'Segar' 
  | 'Non Kopi' 
  | 'Topping' 
  | 'Snack';
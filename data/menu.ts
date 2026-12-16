export type MenuCategory = "Coffee" | "Non-Coffee";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  imageUrl: string;
}

const image = (photoId: string): string =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=900&q=80`;

export const menu: readonly MenuItem[] = [
  {
    id: "americano",
    name: "Americano",
    category: "Coffee",
    price: 18000,
    imageUrl: image("photo-1509042239860-f550ce710b93"),
  },
  {
    id: "cafe-latte",
    name: "Cafe Latte",
    category: "Coffee",
    price: 22000,
    imageUrl: image("photo-1461023058943-07fcbe16d735"),
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    category: "Coffee",
    price: 25000,
    imageUrl: image("photo-1495474472287-4d71bcdd2085"),
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "Coffee",
    price: 22000,
    imageUrl: image("photo-1442512595331-e89e73853f31"),
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "Non-Coffee",
    price: 23000,
    imageUrl: image("photo-1515823064-d6e0c04616a7"),
  },
  {
    id: "chocolate",
    name: "Chocolate",
    category: "Non-Coffee",
    price: 20000,
    imageUrl: image("photo-1606313564200-e75d5e30476c"),
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    category: "Non-Coffee",
    price: 22000,
    imageUrl: image("photo-1578985545062-69928b1d9587"),
  },
  {
    id: "strawberry-milk",
    name: "Strawberry Milk",
    category: "Non-Coffee",
    price: 20000,
    imageUrl: image("photo-1572490122747-3968b75cc699"),
  },
];

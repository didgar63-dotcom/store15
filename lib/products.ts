export type Product = {
  slug: string;
  name: string;
  priceCents: number;
};
export const demoProducts: Product[] = [
  { slug: "luxe-watch", name: "Luxe Watch", priceCents: 450000 },
  { slug: "diamond-ring", name: "Diamond Ring", priceCents: 1250000 },
  { slug: "silk-scarf", name: "Silk Scarf", priceCents: 80000 }
];

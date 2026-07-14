// src/services/api.js

const DUMMY_PRODUCTS = [
  {
    id: 'p1',
    name: 'Wireless Headphone',
    category: 'Electronics',
    price: 520,
    rating: 4.8,
    reviews: 120,
    seller: 'Tariqul Isalm',
    colors: ['#5B2A86', '#1A1A1A', '#8B5A2B', '#D9A679', '#C7C7C7'],
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600',
    description:
      'Lorem ipsum dolor sit amet consectetur. Placerat sed vitae sed. A blandit purus eget vitae.',
  },

  {
    id: 'p2',
    name: 'Woman Sweater',
    category: "Women's Fashion",
    price: 70,
    rating: 4.5,
    reviews: 65,
    seller: 'Aisyah Store',
    colors: ['#E56B6F', '#1A1A1A', '#8B5A2B', '#C7C7C7'],
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600',
    description:
      'Sweter wanita nyaman dengan bahan lembut, cocok untuk cuaca dingin.',
  },

  {
    id: 'p3',
    name: 'Smart Watch',
    category: 'Electronics',
    price: 55,
    rating: 4.6,
    reviews: 88,
    seller: 'Gadget Hub',
    colors: ['#1A1A1A', '#C7C7C7'],
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    description: 'Smartwatch dengan pelacak kebugaran dan notifikasi pintar.',
  },

  {
    id: 'p4',
    name: 'Sneakers Classic',
    category: 'Shoes',
    price: 89,
    rating: 4.7,
    reviews: 210,
    seller: 'UrbanStep',
    colors: ['#D9A679', '#1A1A1A'],
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    description: 'Sneakers klasik dengan kenyamanan maksimal.',
  },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchProducts() {
  await delay(600);
  return DUMMY_PRODUCTS;
}

export async function fetchProductById(id) {
  await delay(400);

  const product = DUMMY_PRODUCTS.find((item) => item.id === id);

  if (!product) {
    throw new Error('Produk tidak ditemukan');
  }

  return product;
}

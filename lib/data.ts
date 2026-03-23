export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: string
  rating: number
  reviewCount: number
  stock: number
  featured?: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  image: string
  productCount: number
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Eletrônicos",
    slug: "eletronicos",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop",
    productCount: 24,
  },
  {
    id: "2",
    name: "Vestuário",
    slug: "vestuario",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop",
    productCount: 36,
  },
  {
    id: "3",
    name: "Casa & Decoração",
    slug: "casa-decoracao",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    productCount: 18,
  },
  {
    id: "4",
    name: "Acessórios",
    slug: "acessorios",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    productCount: 42,
  },
]

export const products: Product[] = [
  {
    id: "1",
    name: "Fone de Ouvido Wireless Pro",
    description: "Fone de ouvido sem fio premium com cancelamento de ruído ativo, qualidade de áudio excepcional e bateria de longa duração. Design ergonômico para conforto durante uso prolongado.",
    price: 899.90,
    originalPrice: 1199.90,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=600&h=600&fit=crop",
    ],
    category: "Eletrônicos",
    rating: 4.8,
    reviewCount: 234,
    stock: 15,
    featured: true,
  },
  {
    id: "2",
    name: "Smartwatch Series X",
    description: "Smartwatch de última geração com monitoramento de saúde avançado, GPS integrado e tela AMOLED vibrante. Resistente à água e com bateria de até 7 dias.",
    price: 1499.90,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&h=600&fit=crop",
    ],
    category: "Eletrônicos",
    rating: 4.9,
    reviewCount: 567,
    stock: 8,
    featured: true,
  },
  {
    id: "3",
    name: "Bolsa de Couro Premium",
    description: "Bolsa de couro legítimo feita artesanalmente com acabamento impecável. Design atemporal que combina elegância e funcionalidade.",
    price: 699.90,
    originalPrice: 899.90,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=600&fit=crop",
    ],
    category: "Acessórios",
    rating: 4.7,
    reviewCount: 189,
    stock: 12,
    featured: true,
  },
  {
    id: "4",
    name: "Luminária de Mesa Moderna",
    description: "Luminária LED com design minimalista e ajuste de intensidade. Perfeita para home office ou decoração contemporânea.",
    price: 299.90,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
    ],
    category: "Casa & Decoração",
    rating: 4.5,
    reviewCount: 78,
    stock: 25,
    featured: true,
  },
  {
    id: "5",
    name: "Camiseta Premium Algodão",
    description: "Camiseta de algodão orgânico com corte moderno e confortável. Tecido respirável e durável para uso diário.",
    price: 149.90,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600&h=600&fit=crop",
    ],
    category: "Vestuário",
    rating: 4.6,
    reviewCount: 312,
    stock: 50,
  },
  {
    id: "6",
    name: "Câmera Digital Profissional",
    description: "Câmera mirrorless com sensor full-frame, gravação em 4K e estabilização de imagem. Ideal para fotógrafos e videomakers.",
    price: 4999.90,
    originalPrice: 5999.90,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&h=600&fit=crop",
    ],
    category: "Eletrônicos",
    rating: 4.9,
    reviewCount: 156,
    stock: 5,
  },
  {
    id: "7",
    name: "Tênis Running Elite",
    description: "Tênis de corrida com tecnologia de amortecimento avançada e design aerodinâmico. Conforto e performance para atletas.",
    price: 599.90,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=600&fit=crop",
    ],
    category: "Vestuário",
    rating: 4.7,
    reviewCount: 445,
    stock: 30,
  },
  {
    id: "8",
    name: "Vaso Cerâmica Artesanal",
    description: "Vaso de cerâmica feito à mão com acabamento único. Cada peça é exclusiva e traz um toque especial à decoração.",
    price: 189.90,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&h=600&fit=crop",
    ],
    category: "Casa & Decoração",
    rating: 4.4,
    reviewCount: 67,
    stock: 18,
  },
  {
    id: "9",
    name: "Óculos de Sol Polarizado",
    description: "Óculos de sol com lentes polarizadas de alta qualidade e armação em acetato italiano. Proteção UV400 e estilo sofisticado.",
    price: 449.90,
    originalPrice: 549.90,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=600&fit=crop",
    ],
    category: "Acessórios",
    rating: 4.6,
    reviewCount: 223,
    stock: 22,
  },
  {
    id: "10",
    name: "Teclado Mecânico RGB",
    description: "Teclado mecânico com switches premium, iluminação RGB personalizável e construção em alumínio. Ideal para gamers e profissionais.",
    price: 799.90,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=600&fit=crop",
    ],
    category: "Eletrônicos",
    rating: 4.8,
    reviewCount: 389,
    stock: 20,
  },
  {
    id: "11",
    name: "Mochila Urban Pro",
    description: "Mochila moderna com compartimento acolchoado para notebook, material impermeável e design ergonômico. Perfeita para o dia a dia.",
    price: 349.90,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
    ],
    category: "Acessórios",
    rating: 4.5,
    reviewCount: 178,
    stock: 35,
  },
  {
    id: "12",
    name: "Cadeira Ergonômica",
    description: "Cadeira de escritório com suporte lombar ajustável, apoio de braços e revestimento em mesh respirável. Conforto para longas jornadas.",
    price: 1299.90,
    originalPrice: 1599.90,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=600&fit=crop",
    ],
    category: "Casa & Decoração",
    rating: 4.7,
    reviewCount: 256,
    stock: 10,
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category)
}

export function getRelatedProducts(productId: string, limit: number = 4): Product[] {
  const product = getProductById(productId)
  if (!product) return []
  return products
    .filter((p) => p.category === product.category && p.id !== productId)
    .slice(0, limit)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price)
}

// Orders data for admin
export interface Order {
  id: string
  customer: {
    name: string
    email: string
  }
  items: {
    productId: string
    productName: string
    quantity: number
    price: number
  }[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  date: string
  shippingAddress: {
    street: string
    city: string
    state: string
    zipCode: string
  }
}

export const orders: Order[] = [
  {
    id: "ORD-001",
    customer: { name: "Maria Silva", email: "maria@email.com" },
    items: [
      { productId: "1", productName: "Fone de Ouvido Wireless Pro", quantity: 1, price: 899.90 },
      { productId: "5", productName: "Camiseta Premium Algodão", quantity: 2, price: 149.90 },
    ],
    total: 1199.70,
    status: "delivered",
    date: "2026-03-10",
    shippingAddress: { street: "Rua das Flores, 123", city: "São Paulo", state: "SP", zipCode: "01234-567" },
  },
  {
    id: "ORD-002",
    customer: { name: "João Santos", email: "joao@email.com" },
    items: [
      { productId: "2", productName: "Smartwatch Series X", quantity: 1, price: 1499.90 },
    ],
    total: 1499.90,
    status: "shipped",
    date: "2026-03-11",
    shippingAddress: { street: "Av. Brasil, 456", city: "Rio de Janeiro", state: "RJ", zipCode: "20000-000" },
  },
  {
    id: "ORD-003",
    customer: { name: "Ana Oliveira", email: "ana@email.com" },
    items: [
      { productId: "3", productName: "Bolsa de Couro Premium", quantity: 1, price: 699.90 },
      { productId: "9", productName: "Óculos de Sol Polarizado", quantity: 1, price: 449.90 },
    ],
    total: 1149.80,
    status: "processing",
    date: "2026-03-11",
    shippingAddress: { street: "Rua Central, 789", city: "Belo Horizonte", state: "MG", zipCode: "30000-000" },
  },
  {
    id: "ORD-004",
    customer: { name: "Pedro Costa", email: "pedro@email.com" },
    items: [
      { productId: "6", productName: "Câmera Digital Profissional", quantity: 1, price: 4999.90 },
    ],
    total: 4999.90,
    status: "pending",
    date: "2026-03-11",
    shippingAddress: { street: "Av. Paulista, 1000", city: "São Paulo", state: "SP", zipCode: "01310-100" },
  },
  {
    id: "ORD-005",
    customer: { name: "Carla Ferreira", email: "carla@email.com" },
    items: [
      { productId: "12", productName: "Cadeira Ergonômica", quantity: 1, price: 1299.90 },
      { productId: "4", productName: "Luminária de Mesa Moderna", quantity: 2, price: 299.90 },
    ],
    total: 1899.70,
    status: "delivered",
    date: "2026-03-09",
    shippingAddress: { street: "Rua do Comércio, 50", city: "Curitiba", state: "PR", zipCode: "80000-000" },
  },
  {
    id: "ORD-006",
    customer: { name: "Lucas Mendes", email: "lucas@email.com" },
    items: [
      { productId: "10", productName: "Teclado Mecânico RGB", quantity: 1, price: 799.90 },
      { productId: "7", productName: "Tênis Running Elite", quantity: 1, price: 599.90 },
    ],
    total: 1399.80,
    status: "shipped",
    date: "2026-03-10",
    shippingAddress: { street: "Av. Independência, 200", city: "Porto Alegre", state: "RS", zipCode: "90000-000" },
  },
  {
    id: "ORD-007",
    customer: { name: "Fernanda Lima", email: "fernanda@email.com" },
    items: [
      { productId: "8", productName: "Vaso Cerâmica Artesanal", quantity: 3, price: 189.90 },
    ],
    total: 569.70,
    status: "cancelled",
    date: "2026-03-08",
    shippingAddress: { street: "Rua das Palmeiras, 75", city: "Salvador", state: "BA", zipCode: "40000-000" },
  },
  {
    id: "ORD-008",
    customer: { name: "Ricardo Alves", email: "ricardo@email.com" },
    items: [
      { productId: "11", productName: "Mochila Urban Pro", quantity: 1, price: 349.90 },
    ],
    total: 349.90,
    status: "processing",
    date: "2026-03-11",
    shippingAddress: { street: "Av. Norte, 300", city: "Recife", state: "PE", zipCode: "50000-000" },
  },
]

export function getOrderById(id: string): Order | undefined {
  return orders.find((order) => order.id === id)
}

export function getOrdersByStatus(status: Order["status"]): Order[] {
  return orders.filter((order) => order.status === status)
}

export function getLowStockProducts(threshold: number = 10): Product[] {
  return products.filter((product) => product.stock <= threshold)
}

export function getTodayOrders(): Order[] {
  const today = new Date().toISOString().split("T")[0]
  return orders.filter((order) => order.date === today)
}

export function getTotalSales(): number {
  return orders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + order.total, 0)
}

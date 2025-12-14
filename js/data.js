// ===================================
// DATA MODULE - Sample Products & Storage
// ===================================

// Sample laptop data with comprehensive categories
const laptopCategories = {
  gaming: 'Gaming',
  business: 'Business',
  ultrabook: 'Ultrabook',
  twoinone: '2-in-1',
  budget: 'Budget',
  workstation: 'Workstation'
};

// Sample mobile data with comprehensive categories
const mobileCategories = {
  flagship: 'Flagship',
  midrange: 'Mid-Range',
  budget: 'Budget',
  gaming: 'Gaming Phone',
  camera: 'Camera Phone'
};

// Sample laptop products
const sampleLaptops = [
  {
    id: 'lap_001',
    name: 'ASUS ROG Strix G15 Gaming Laptop',
    category: 'gaming',
    type: 'laptop',
    brand: 'ASUS',
    price: 124999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80',
    specs: {
      processor: 'AMD Ryzen 9 5900HX',
      ram: '16GB DDR4',
      storage: '1TB SSD',
      graphics: 'NVIDIA RTX 3070',
      display: '15.6" FHD 144Hz',
      os: 'Windows 11'
    },
    description: 'Powerful gaming laptop with top-tier performance for AAA games and content creation.',
    sellerId: 'seller_1',
    sellerName: 'TechStore Pro',
    rating: 4.8,
    dateAdded: new Date('2024-12-01')
  },
  {
    id: 'lap_002',
    name: 'Dell XPS 13 Ultrabook',
    category: 'ultrabook',
    type: 'laptop',
    brand: 'Dell',
    price: 98999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80',
    specs: {
      processor: 'Intel Core i7-1185G7',
      ram: '16GB LPDDR4x',
      storage: '512GB SSD',
      graphics: 'Intel Iris Xe',
      display: '13.4" FHD+',
      os: 'Windows 11'
    },
    description: 'Premium ultrabook with stunning display and exceptional portability.',
    sellerId: 'seller_2',
    sellerName: 'Laptop Hub',
    rating: 4.7,
    dateAdded: new Date('2024-12-05')
  },
  {
    id: 'lap_003',
    name: 'HP Pavilion 15 Business Laptop',
    category: 'business',
    type: 'laptop',
    brand: 'HP',
    price: 52999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
    specs: {
      processor: 'Intel Core i5-1135G7',
      ram: '8GB DDR4',
      storage: '512GB SSD',
      graphics: 'Intel Iris Xe',
      display: '15.6" FHD',
      os: 'Windows 11 Pro'
    },
    description: 'Reliable business laptop perfect for professionals and students.',
    sellerId: 'seller_1',
    sellerName: 'TechStore Pro',
    rating: 4.5,
    dateAdded: new Date('2024-12-03')
  },
  {
    id: 'lap_004',
    name: 'Lenovo ThinkPad X1 Carbon',
    category: 'business',
    type: 'laptop',
    brand: 'Lenovo',
    price: 135000,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&q=80',
    specs: {
      processor: 'Intel Core i7-1165G7',
      ram: '16GB LPDDR4x',
      storage: '1TB SSD',
      graphics: 'Intel Iris Xe',
      display: '14" WQHD',
      os: 'Windows 11 Pro'
    },
    description: 'Premium business laptop with military-grade durability and unmatched productivity.',
    sellerId: 'seller_3',
    sellerName: 'ElectroBazaar',
    rating: 4.9,
    dateAdded: new Date('2024-11-28')
  },
  {
    id: 'lap_005',
    name: 'MacBook Air M2',
    category: 'ultrabook',
    type: 'laptop',
    brand: 'Apple',
    price: 119900,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
    specs: {
      processor: 'Apple M2 Chip',
      ram: '8GB Unified Memory',
      storage: '256GB SSD',
      graphics: '8-Core GPU',
      display: '13.6" Liquid Retina',
      os: 'macOS Ventura'
    },
    description: 'Sleek and powerful with Apple Silicon, perfect for creative professionals.',
    sellerId: 'seller_4',
    sellerName: 'iWorld Store',
    rating: 4.9,
    dateAdded: new Date('2024-12-10')
  },
  {
    id: 'lap_006',
    name: 'Acer Nitro 5 Gaming',
    category: 'gaming',
    type: 'laptop',
    brand: 'Acer',
    price: 84999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80',
    specs: {
      processor: 'Intel Core i5-11400H',
      ram: '16GB DDR4',
      storage: '512GB SSD',
      graphics: 'NVIDIA GTX 1650',
      display: '15.6" FHD 144Hz',
      os: 'Windows 11'
    },
    description: 'Affordable gaming laptop with solid performance for esports and casual gaming.',
    sellerId: 'seller_1',
    sellerName: 'TechStore Pro',
    rating: 4.4,
    dateAdded: new Date('2024-12-07')
  },
  {
    id: 'lap_007',
    name: 'Microsoft Surface Laptop 5',
    category: 'twoinone',
    type: 'laptop',
    brand: 'Microsoft',
    price: 129999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80',
    specs: {
      processor: 'Intel Core i7-1255U',
      ram: '16GB LPDDR5x',
      storage: '512GB SSD',
      graphics: 'Intel Iris Xe',
      display: '13.5" PixelSense',
      os: 'Windows 11'
    },
    description: 'Premium convertible laptop with touchscreen and Surface Pen support.',
    sellerId: 'seller_2',
    sellerName: 'Laptop Hub',
    rating: 4.7,
    dateAdded: new Date('2024-12-02')
  },
  {
    id: 'lap_008',
    name: 'ASUS VivoBook 15',
    category: 'budget',
    type: 'laptop',
    brand: 'ASUS',
    price: 38999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80',
    specs: {
      processor: 'Intel Core i3-1115G4',
      ram: '8GB DDR4',
      storage: '256GB SSD',
      graphics: 'Intel UHD',
      display: '15.6" FHD',
      os: 'Windows 11'
    },
    description: 'Budget-friendly laptop for everyday computing and productivity tasks.',
    sellerId: 'seller_3',
    sellerName: 'ElectroBazaar',
    rating: 4.2,
    dateAdded: new Date('2024-12-06')
  }
];

// Sample mobile products
const sampleMobiles = [
  {
    id: 'mob_001',
    name: 'iPhone 15 Pro Max',
    category: 'flagship',
    type: 'mobile',
    brand: 'Apple',
    price: 159900,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1592286927505-02c44f47e5c0?w=800&q=80',
    specs: {
      processor: 'A17 Pro Chip',
      ram: '8GB',
      storage: '256GB',
      camera: '48MP + 12MP + 12MP',
      display: '6.7" Super Retina XDR',
      battery: '4422 mAh'
    },
    description: 'Latest flagship iPhone with titanium design and advanced camera system.',
    sellerId: 'seller_4',
    sellerName: 'iWorld Store',
    rating: 4.9,
    dateAdded: new Date('2024-12-08')
  },
  {
    id: 'mob_002',
    name: 'Samsung Galaxy S23 Ultra',
    category: 'flagship',
    type: 'mobile',
    brand: 'Samsung',
    price: 124999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80',
    specs: {
      processor: 'Snapdragon 8 Gen 2',
      ram: '12GB',
      storage: '256GB',
      camera: '200MP + 12MP + 10MP + 10MP',
      display: '6.8" Dynamic AMOLED 2X',
      battery: '5000 mAh'
    },
    description: 'Premium Android flagship with S Pen and incredible camera capabilities.',
    sellerId: 'seller_1',
    sellerName: 'TechStore Pro',
    rating: 4.8,
    dateAdded: new Date('2024-12-04')
  },
  {
    id: 'mob_003',
    name: 'OnePlus 11',
    category: 'flagship',
    type: 'mobile',
    brand: 'OnePlus',
    price: 56999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',
    specs: {
      processor: 'Snapdragon 8 Gen 2',
      ram: '8GB',
      storage: '128GB',
      camera: '50MP + 48MP + 32MP',
      display: '6.7" AMOLED',
      battery: '5000 mAh'
    },
    description: 'Flagship killer with Hasselblad camera and ultra-fast charging.',
    sellerId: 'seller_2',
    sellerName: 'Laptop Hub',
    rating: 4.6,
    dateAdded: new Date('2024-12-09')
  },
  {
    id: 'mob_004',
    name: 'Google Pixel 8 Pro',
    category: 'camera',
    type: 'mobile',
    brand: 'Google',
    price: 106999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    specs: {
      processor: 'Google Tensor G3',
      ram: '12GB',
      storage: '256GB',
      camera: '50MP + 48MP + 48MP',
      display: '6.7" LTPO OLED',
      battery: '5050 mAh'
    },
    description: 'Best-in-class camera phone with AI-powered photography features.',
    sellerId: 'seller_3',
    sellerName: 'ElectroBazaar',
    rating: 4.8,
    dateAdded: new Date('2024-11-30')
  },
  {
    id: 'mob_005',
    name: 'Xiaomi 13 Pro',
    category: 'camera',
    type: 'mobile',
    brand: 'Xiaomi',
    price: 79999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800&q=80',
    specs: {
      processor: 'Snapdragon 8 Gen 2',
      ram: '12GB',
      storage: '256GB',
      camera: '50MP + 50MP + 50MP',
      display: '6.73" AMOLED',
      battery: '4820 mAh'
    },
    description: 'Leica-engineered cameras with exceptional low-light photography.',
    sellerId: 'seller_1',
    sellerName: 'TechStore Pro',
    rating: 4.5,
    dateAdded: new Date('2024-12-11')
  },
  {
    id: 'mob_006',
    name: 'Nothing Phone (2)',
    category: 'midrange',
    type: 'mobile',
    brand: 'Nothing',
    price: 44999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',
    specs: {
      processor: 'Snapdragon 8+ Gen 1',
      ram: '8GB',
      storage: '128GB',
      camera: '50MP + 50MP',
      display: '6.7" LTPO AMOLED',
      battery: '4700 mAh'
    },
    description: 'Unique design with Glyph interface and flagship-level performance.',
    sellerId: 'seller_2',
    sellerName: 'Laptop Hub',
    rating: 4.4,
    dateAdded: new Date('2024-12-05')
  },
  {
    id: 'mob_007',
    name: 'ASUS ROG Phone 7',
    category: 'gaming',
    type: 'mobile',
    brand: 'ASUS',
    price: 69999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1592286927505-02c44f47e5c0?w=800&q=80',
    specs: {
      processor: 'Snapdragon 8 Gen 2',
      ram: '12GB',
      storage: '256GB',
      camera: '50MP + 13MP + 5MP',
      display: '6.78" AMOLED 165Hz',
      battery: '6000 mAh'
    },
    description: 'Ultimate gaming phone with AirTriggers and advanced cooling system.',
    sellerId: 'seller_5',
    sellerName: 'GameZone Electronics',
    rating: 4.7,
    dateAdded: new Date('2024-12-03')
  },
  {
    id: 'mob_008',
    name: 'Realme Narzo 60 Pro',
    category: 'budget',
    type: 'mobile',
    brand: 'Realme',
    price: 23999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80',
    specs: {
      processor: 'Dimensity 7050',
      ram: '8GB',
      storage: '128GB',
      camera: '100MP + 2MP + 2MP',
      display: '6.7" AMOLED',
      battery: '5000 mAh'
    },
    description: 'Budget smartphone with impressive camera and fast performance.',
    sellerId: 'seller_3',
    sellerName: 'ElectroBazaar',
    rating: 4.3,
    dateAdded: new Date('2024-12-12')
  },
  {
    id: 'mob_009',
    name: 'Motorola Edge 40',
    category: 'midrange',
    type: 'mobile',
    brand: 'Motorola',
    price: 29999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    specs: {
      processor: 'Dimensity 8020',
      ram: '8GB',
      storage: '256GB',
      camera: '50MP + 13MP',
      display: '6.55" pOLED 144Hz',
      battery: '4400 mAh'
    },
    description: 'Sleek mid-range phone with curved display and clean Android experience.',
    sellerId: 'seller_2',
    sellerName: 'Laptop Hub',
    rating: 4.4,
    dateAdded: new Date('2024-12-01')
  },
  {
    id: 'mob_010',
    name: 'Vivo V29 Pro',
    category: 'camera',
    type: 'mobile',
    brand: 'Vivo',
    price: 39999,
    condition: 'new',
    image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800&q=80',
    specs: {
      processor: 'Dimensity 8200',
      ram: '12GB',
      storage: '256GB',
      camera: '50MP + 12MP + 8MP',
      display: '6.78" AMOLED',
      battery: '4600 mAh'
    },
    description: 'Camera-focused smartphone with professional portrait features and Aura Light.',
    sellerId: 'seller_1',
    sellerName: 'TechStore Pro',
    rating: 4.5,
    dateAdded: new Date('2024-12-07')
  }
];

// Combine all products
const allProducts = [...sampleLaptops, ...sampleMobiles];

// Initialize localStorage with sample data
function initializeData() {
  if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(allProducts));
  }
  
  if (!localStorage.getItem('users')) {
    const sampleUsers = [
      {
        id: 'user_1',
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'demo123', // In production, this should be hashed
        phone: '+91 9876543210',
        createdAt: new Date('2024-11-01')
      }
    ];
    localStorage.setItem('users', JSON.stringify(sampleUsers));
  }
  
  if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
  }
  
  if (!localStorage.getItem('orders')) {
    localStorage.setItem('orders', JSON.stringify([]));
  }
}

// Data access functions
const DataService = {
  // Products
  getAllProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
  },
  
  getProductById(id) {
    const products = this.getAllProducts();
    return products.find(p => p.id === id);
  },
  
  getProductsByType(type) {
    const products = this.getAllProducts();
    return products.filter(p => p.type === type);
  },
  
  getProductsByCategory(category) {
    const products = this.getAllProducts();
    return products.filter(p => p.category === category);
  },
  
  addProduct(product) {
    const products = this.getAllProducts();
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
  },
  
  updateProduct(id, updatedProduct) {
    const products = this.getAllProducts();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updatedProduct };
      localStorage.setItem('products', JSON.stringify(products));
    }
  },
  
  deleteProduct(id) {
    const products = this.getAllProducts();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem('products', JSON.stringify(filtered));
  },
  
  // Users
  getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
  },
  
  getUserById(id) {
    const users = this.getUsers();
    return users.find(u => u.id === id);
  },
  
  addUser(user) {
    const users = this.getUsers();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  },
  
  // Cart
  getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
  },
  
  setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
  },
  
  // Orders
  getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
  },
  
  addOrder(order) {
    const orders = this.getOrders();
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
  }
};

// Export for use in other modules
window.DataService = DataService;
window.laptopCategories = laptopCategories;
window.mobileCategories = mobileCategories;
window.initializeData = initializeData;

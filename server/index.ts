import express, { Request, Response } from 'express';
import cors from 'cors';
import { Product, Order, RestockNotification, CartItem, GroupCartItem } from './types';

// Initialize Express app
const app = express();
const PORT = 3001;

// --- Middleware ---
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Enable JSON body parsing

// --- In-Memory Database Simulation ---
// In a real application, this data would come from a database like PostgreSQL or MongoDB.

const PRODUCTS: Product[] = [
  // Cheesecakes
  { id: 1, name: '原味乳酪蛋糕', category: '乳酪蛋糕', price: 480, originalPrice: 600, imageUrl: 'https://images.unsplash.com/photo-1542826438-c32144d6b010?q=80&w=400&h=300&fit=crop' },
  { id: 2, name: '檸檬乳酪蛋糕', category: '乳酪蛋糕', price: 480, originalPrice: 600, imageUrl: 'https://images.unsplash.com/photo-1613293633831-2da4471a257c?q=80&w=400&h=300&fit=crop' },
  { id: 3, name: '芒果乳酪蛋糕', category: '乳酪蛋糕', price: 480, originalPrice: 600, imageUrl: 'https://images.unsplash.com/photo-1559535332-34a8e6833a60?q=80&w=400&h=300&fit=crop' },
  { id: 4, name: '草莓乳酪蛋糕', category: '乳酪蛋糕', price: 480, originalPrice: 600, imageUrl: 'https://images.unsplash.com/photo-1565791383-305101535764?q=80&w=400&h=300&fit=crop' },
  { id: 5, name: 'OREO巧克力乳酪蛋糕', category: '乳酪蛋糕', price: 480, originalPrice: 600, imageUrl: 'https://images.unsplash.com/photo-1608708316885-c335b11115b8?q=80&w=400&h=300&fit=crop' },

  // Nama Chocolate - Original
  { id: 6, name: '66%皇家經典生巧克力', category: '生巧克力 - 原味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1601284988015-772c3b635f12?q=80&w=400&h=300&fit=crop' },
  { id: 7, name: '83%特比利亞生巧克力', category: '生巧克力 - 原味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1579555755208-fb099dd41e9e?q=80&w=400&h=300&fit=crop' },
  { id: 8, name: '100%愛爾帕寇生巧克力', category: '生巧克力 - 原味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1590088276997-394e339f77f0?q=80&w=400&h=300&fit=crop' },

  // Nama Chocolate - Tea
  { id: 9, name: '台灣四季春生巧克力', category: '生巧克力 - 茶味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1551884831-bbf3b762c262?q=80&w=400&h=300&fit=crop' },
  { id: 10, name: '靜岡抹茶生巧克力', category: '生巧克力 - 茶味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1587351177716-16a573234e63?q=80&w=400&h=300&fit=crop' },
  { id: 11, name: '唐寧伯爵茶生巧克力', category: '生巧克力 - 茶味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1629812497861-12c8b73f760e?q=80&w=400&h=300&fit=crop' },
  { id: 12, name: '牧之原焙茶生巧克力', category: '生巧克力 - 茶味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1592496222415-321a71999203?q=80&w=400&h=300&fit=crop' },

  // Nama Chocolate - Liquor
  { id: 13, name: '秋雅梅酒生巧克力', category: '生巧克力 - 酒味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1633513751333-5b8d234f4d2f?q=80&w=400&h=300&fit=crop' },
  { id: 14, name: '羅納河血桃生巧克力', category: '生巧克力 - 酒味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1610431335355-520f92b0df9f?q=80&w=400&h=300&fit=crop' },
  { id: 15, name: '櫻桃白蘭地生巧克力', category: '生巧克力 - 酒味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1609423298640-37593259a43a?q=80&w=400&h=300&fit=crop' },
  { id: 16, name: '伯爵萊姆酒生巧克力', category: '生巧克力 - 酒味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1631779346502-3158c3934c56?q=80&w=400&h=300&fit=crop' },
  { id: 17, name: '蘇格蘭威士忌生巧克力', category: '生巧克力 - 酒味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1542571247-38020412a8cb?q=80&w=400&h=300&fit=crop' },

  // Nama Chocolate - Flavor
  { id: 18, name: '曼特寧咖啡生巧克力', category: '生巧克力 - 風味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78d8d590d?q=80&w=400&h=300&fit=crop' },
  { id: 19, name: '法式玫瑰生巧克力', category: '生巧克力 - 風味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1596005702227-8d0793a3aa2f?q=80&w=400&h=300&fit=crop' },
  { id: 20, name: '草莓生巧克力', category: '生巧克力 - 風味', price: 360, originalPrice: 450, imageUrl: 'https://images.unsplash.com/photo-1611293391209-5a8222105423?q=80&w=400&h=300&fit=crop', isOutOfStock: true },
];

const orders: Order[] = [];
const restockNotifications: RestockNotification[] = [];

// --- API Endpoints ---

// Health check
app.get('/api', (req: Request, res: Response) => {
  res.send('甜點店後端 API 正在運行中！ (Dessert Shop Backend API is running!)');
});

/**
 * @route   GET /api/products
 * @desc    Get all available products
 */
app.get('/api/products', (req: Request, res: Response) => {
  res.json(PRODUCTS);
});

/**
 * @route   POST /api/orders
 * @desc    Create a new order (personal or group)
 */
app.post('/api/orders', (req: Request, res: Response) => {
  const { mode, items, total } = req.body as { mode: 'personal' | 'group', items: (CartItem | GroupCartItem)[], total: number };

  if (!mode || !items || items.length === 0 || total === undefined) {
    return res.status(400).json({ message: '無效的訂單資料 (Invalid order data)' });
  }

  const newOrder: Order = {
    id: `order_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    mode,
    items,
    total,
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);
  console.log('--- New Order Received ---');
  console.log(JSON.stringify(newOrder, null, 2));
  console.log('--------------------------');

  res.status(201).json({ message: '訂單已成功建立 (Order created successfully)', order: newOrder });
});

/**
 * @route   POST /api/restock-notifications
 * @desc    Register for a restock notification
 */
app.post('/api/restock-notifications', (req: Request, res: Response) => {
  const { productId, email } = req.body as { productId: number, email: string };

  if (!productId || !email) {
    return res.status(400).json({ message: '缺少商品 ID 或 Email (Missing productId or email)' });
  }

  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: '找不到該商品 (Product not found)' });
  }

  const newNotification: RestockNotification = {
    id: `notif_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    productId,
    productName: product.name,
    email,
    createdAt: new Date().toISOString(),
  };

  restockNotifications.push(newNotification);
  console.log('--- New Restock Notification Request ---');
  console.log(JSON.stringify(newNotification, null, 2));
  console.log('------------------------------------');

  res.status(201).json({ message: '已成功登記貨到通知 (Restock notification registered successfully)' });
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🚀 伺服器正在 http://localhost:${PORT} 上運行`);
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
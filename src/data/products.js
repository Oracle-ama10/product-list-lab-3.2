// src/data/products.js (ปรับปรุง)
export const categories = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'electronics', name: 'อิเล็กทรอนิกส์' },
    { id: 'clothing', name: 'เสื้อผ้า' },
    { id: 'books', name: 'หนังสือ' }
];

export const products = [
    {
        id: 1,
        name: 'iPhone 15 Pro',
        category: 'electronics',
        price: 45900,
        originalPrice: 48900, 
        discount: 6, 
        image: 'https://placehold.co/300x300/007bff/ffffff?text=iPhone+15',
        description: 'สมาร์ทโฟนล่าสุดจาก Apple',
        inStock: true,
        rating: 4.8
    },
    {
        id: 2,
        name: 'เสื้อยืดผ้าฝ้าย',
        category: 'clothing',
        price: 299,
        originalPrice: 350, 
        discount: 15, 
        image: 'https://placehold.co/300x300/ffc107/000000?text=T-Shirt',
        description: 'เสื้อยืดผ้าฝ้าย 100% นุ่มสบาย',
        inStock: true,
        rating: 4.2
    },
    {
        id: 3,
        name: 'หนังสือ React.js Guide',
        category: 'books',
        price: 650,
        originalPrice: 650,
        discount: 0,
        image: 'https://placehold.co/300x300/17a2b8/ffffff?text=React+Book',
        description: 'คู่มือเรียนรู้ React.js ฉบับสมบูรณ์',
        inStock: false,
        rating: 4.7
    },
    // เพิ่มสินค้าใหม่สำหรับ Challenge 1
    {
        id: 4,
        name: 'หูฟังไร้สาย MX5',
        category: 'electronics',
        price: 12500,
        originalPrice: 15000,
        discount: 17,
        image: 'https://placehold.co/300x300/28a745/ffffff?text=Headphones',
        description: 'หูฟังตัดเสียงรบกวนระดับพรีเมียม',
        inStock: true,
        rating: 4.9
    },
    {
        id: 5,
        name: 'กางเกงยีนส์เดนิม',
        category: 'clothing',
        price: 990,
        originalPrice: 1200,
        discount: 18,
        image: 'https://placehold.co/300x300/dc3545/ffffff?text=Jeans',
        description: 'กางเกงยีนส์ทรงสลิมฟิต',
        inStock: true,
        rating: 4.1
    },
    {
        id: 6,
        name: 'นวนิยายแฟนตาซี',
        category: 'books',
        price: 350,
        originalPrice: 350,
        discount: 0,
        image: 'https://placehold.co/300x300/ffc107/000000?text=Novel',
        description: 'เรื่องราวการผจญภัยในโลกเวทมนตร์',
        inStock: true,
        rating: 4.5
    }
];
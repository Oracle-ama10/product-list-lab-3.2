import React, { useState, useMemo } from 'react'; // อย่าลืมเพิ่ม useMemo
import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, categories, onAddToCart, onViewDetails }) {
    const [selectedCategory, setSelectedCategory] = useState('all');
    
    // 🎯 Challenge 3: เพิ่ม state สำหรับ Search และ Sort
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('name-asc'); // รูปแบบ: field-direction

    // ใช้ useMemo เพื่อป้องกันการคำนวณซ้ำเมื่อ component re-render ที่ไม่จำเป็น
    const filteredAndSortedProducts = useMemo(() => {
        let currentProducts = products;

        // 1. Filtering by Category
        if (selectedCategory !== 'all') {
            currentProducts = currentProducts.filter(product => product.category === selectedCategory);
        }

        // 2. Filtering by Search Query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            // Search ทั้งในชื่อ (name) และคำอธิบาย (description)
            currentProducts = currentProducts.filter(product =>
                product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query)
            );
        }

        // 3. Sorting
        currentProducts = currentProducts.sort((a, b) => {
            const [field, direction] = sortBy.split('-');

            if (field === 'name') {
                const aName = a.name.toLowerCase();
                const bName = b.name.toLowerCase();
                if (aName < bName) return direction === 'asc' ? -1 : 1;
                if (aName > bName) return direction === 'asc' ? 1 : -1;
                return 0;
            } 
            
            // เรียงตามตัวเลข (ราคา/Rating)
            const aValue = a[field];
            const bValue = b[field];
            return direction === 'asc' ? aValue - bValue : bValue - aValue;
        });

        return currentProducts;
    }, [products, selectedCategory, searchQuery, sortBy]); // Dependency Array

    return (
        <div className="product-list-container">
            <div className="header">
                <h1>🛍️ ร้านค้าออนไลน์</h1>
                <p>Lab 3.2 - การสร้าง Components และ Props</p>
            </div>

            {/* 🎯 Challenge 3: Controls Group */}
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
                
                {/* Search Input */}
                <div>
                    <label htmlFor="search-input" style={{ marginRight: '10px' }}>ค้นหา: </label>
                    <input
                        id="search-input"
                        type="text"
                        placeholder="ชื่อสินค้า..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ padding: '8px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc', minWidth: '150px' }}
                    />
                </div>

                {/* Category Filter (เดิม) */}
                <div>
                    <label htmlFor="category-select" style={{ marginRight: '10px' }}>หมวดหมู่: </label>
                    <select 
                        id="category-select"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        style={{ padding: '8px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
                    >
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Sort Dropdown */}
                <div>
                    <label htmlFor="sort-select" style={{ marginRight: '10px' }}>เรียงตาม: </label>
                    <select 
                        id="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        style={{ padding: '8px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
                    >
                        <option value="name-asc">ชื่อ (A-Z)</option>
                        <option value="name-desc">ชื่อ (Z-A)</option>
                        <option value="price-asc">ราคา (น้อยไปมาก)</option>
                        <option value="price-desc">ราคา (มากไปน้อย)</option>
                        <option value="rating-desc">รีวิว (มากไปน้อย)</option>
                    </select>
                </div>
            </div>

            {/* Products Display */}
            {filteredAndSortedProducts.length > 0 ? (
                <div className="products-grid">
                    {filteredAndSortedProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                            onViewDetails={onViewDetails}
                        />
                    ))}
                </div>
            ) : (
                // แสดง Empty State เมื่อไม่พบสินค้า
                <div style={{ textAlign: 'center', padding: '50px', fontSize: '1.2rem', color: '#6c757d' }}>
                    ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา
                </div>
            )}
        </div>
    );
}

ProductList.propTypes = {
    products: PropTypes.array.isRequired,
    categories: PropTypes.array.isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired
};

export default ProductList;
import React from 'react';
import PropTypes from 'prop-types';

// 🎯 Challenge 2: สร้างฟังก์ชันแสดง Star Rating
const renderStars = (rating) => {
    // ใช้ Math.min/Max เพื่อรับประกันว่า rating อยู่ในช่วง 0-5
    const clampedRating = Math.min(5, Math.max(0, rating));
    const fullStars = Math.floor(clampedRating);
    // เช็คว่ามีดาวครึ่งหรือไม่ (มากกว่าหรือเท่ากับ .5)
    const hasHalfStar = clampedRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    const stars = [];
    // ดาวเต็ม (★)
    for (let i = 0; i < fullStars; i++) {
        stars.push(<span key={`full-${i}`} style={{ color: '#ffc107' }}>★</span>);
    }
    // ดาวครึ่ง (✭)
    if (hasHalfStar) {
        stars.push(<span key="half" style={{ color: '#ffc107' }}>✭</span>);
    }
    // ดาวว่าง (☆)
    for (let i = 0; i < emptyStars; i++) {
        stars.push(<span key={`empty-${i}`} style={{ color: '#cccccc' }}>☆</span>);
    }

    return (
        <div style={{ fontSize: '1.2rem', margin: '5px 0' }}>
            {stars}
            <span style={{ fontSize: '0.9rem', color: '#6c757d', marginLeft: '5px' }}>
                ({rating.toFixed(1)})
            </span>
        </div>
    );
};
// ----------------------------------------------------

function ProductCard({ product, onAddToCart, onViewDetails }) {
    const { 
        name, 
        image, 
        description, 
        price, 
        originalPrice, 
        discount, 
        inStock, 
        rating 
    } = product;

    return (
        <div className="product-card">
            <div className="product-image">
                <img 
                    src={image} 
                    alt={name}
                    onError={(e) => {
                        e.target.src = 'https://placehold.co/300x300/cccccc/666666?text=No+Image';
                    }}
                />
            </div>
            
            <div className="product-info">
                <h3 className="product-name">{name}</h3>
                
                {/* Challenge 2: Star Rating Display */}
                {renderStars(rating)}
                
                <p className="product-description">{description}</p>
                
                {/* 🎯 Challenge 1: แสดงส่วนลดและราคาเดิม */}
                <div style={{ marginBottom: '10px' }}>
                    {/* ใช้ conditional rendering เพื่อแสดงราคาเดิมเมื่อมีส่วนลด */}
                    {discount > 0 && (
                        <span 
                            style={{ 
                                textDecoration: 'line-through', // Styling ราคาเดิม
                                color: '#6c757d', 
                                fontSize: '0.9rem', 
                                marginRight: '10px' 
                            }}
                        >
                            ฿{originalPrice.toLocaleString()}
                        </span>
                    )}
                    <span className="product-price">
                        ฿{price.toLocaleString()}
                    </span>
                    {/* ใช้ conditional rendering เพื่อแสดงป้ายส่วนลด */}
                    {discount > 0 && (
                        <span 
                            style={{ 
                                marginLeft: '10px', 
                                background: '#dc3545', 
                                color: 'white', 
                                padding: '3px 8px', 
                                borderRadius: '4px', 
                                fontWeight: 'bold', 
                                fontSize: '0.8rem' 
                            }}
                        >
                            ลด {discount}%
                        </span>
                    )}
                </div>

                <div className="product-actions">
                    <button 
                        className="btn btn-secondary"
                        onClick={() => onViewDetails(product)}
                    >
                        ดูรายละเอียด
                    </button>
                    <button 
                        className="btn btn-primary"
                        onClick={() => onAddToCart(product)}
                        disabled={!inStock}
                    >
                        {inStock ? 'ใส่ตะกร้า' : 'หมดสินค้า'}
                    </button>
                </div>
            </div>
        </div>
    );
}

// 🎯 Challenge 1: อัปเดต PropTypes ด้วย shape()
ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        originalPrice: PropTypes.number, 
        discount: PropTypes.number, 
        image: PropTypes.string,
        description: PropTypes.string,
        inStock: PropTypes.bool.isRequired,
        rating: PropTypes.number.isRequired 
    }).isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired
};

export default ProductCard;
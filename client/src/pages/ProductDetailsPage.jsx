import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetailsPage = () => {
    const { id } = useParams(); // In real app, fetch product by ID
    const { addToCart } = useCart();

    // Mock Product Data
    const product = {
        _id: id,
        name: 'Elegant Evening Gown',
        price: 150.00,
        description: 'A stunning gown perfect for evening events. Features delicate embroidery and a flowing silhouette.',
        images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1583&q=80'],
        variants: [
            { size: 'S', color: 'Gold' },
            { size: 'M', color: 'Gold' },
            { size: 'L', color: 'Gold' }
        ]
    };

    const [qty, setQty] = useState(1);
    const [selectedSize, setSelectedSize] = useState('M');

    const handleAddToCart = () => {
        addToCart({
            product: product._id,
            name: product.name,
            image: product.images[0],
            price: product.price,
        }, qty, { size: selectedSize });
        alert('Added to cart!');
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <Link to="/shop" className="text-gray-500 hover:text-primary mb-8 inline-block">&larr; Back to Shop</Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image */}
                <div>
                    <img src={product.images[0]} alt={product.name} className="w-full rounded-lg shadow-lg" />
                </div>

                {/* Details */}
                <div>
                    <h1 className="text-4xl font-serif font-bold text-primary mb-4">{product.name}</h1>
                    <p className="text-2xl font-semibold text-text mb-6">${product.price.toFixed(2)}</p>
                    <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

                    {/* Variants */}
                    <div className="mb-6">
                        <label className="block text-gray-700 font-bold mb-2">Size</label>
                        <div className="flex space-x-4">
                            {['S', 'M', 'L', 'XL'].map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-4 py-2 border rounded ${selectedSize === size ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:border-primary'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mb-8">
                        <label className="block text-gray-700 font-bold mb-2">Quantity</label>
                        <select
                            value={qty}
                            onChange={(e) => setQty(Number(e.target.value))}
                            className="border border-gray-300 rounded px-3 py-2 w-24 focus:outline-none focus:border-primary"
                        >
                            {[...Array(5).keys()].map(x => (
                                <option key={x + 1} value={x + 1}>{x + 1}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="w-full btn-primary bg-primary text-accent hover:bg-accent hover:text-primary py-4 text-lg rounded-lg shadow-md"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;

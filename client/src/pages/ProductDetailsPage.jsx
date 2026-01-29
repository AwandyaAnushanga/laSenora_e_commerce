import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const { addToCart } = useCart();

    const products = [
        {
            id: 'elegant-evening-gown',
            name: 'Elegant Evening Gown',
            price: 150.0,
            category: 'Dresses',
            description: 'A stunning gown perfect for evening events. Features delicate embroidery and a flowing silhouette.',
            images: [
                'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200'
            ],
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['Gold', 'Black']
        },
        {
            id: 'floral-summer-dress',
            name: 'Floral Summer Dress',
            price: 120.0,
            category: 'Dresses',
            description: 'Lightweight floral print with a soft drape designed for warm days and easy layering.',
            images: [
                'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=1200'
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Cream', 'Rose']
        },
        {
            id: 'tailored-blazer',
            name: 'Tailored Blazer',
            price: 180.0,
            category: 'Jackets',
            description: 'Structured blazer with clean lines and a modern fit, perfect for refined layering.',
            images: [
                'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200'
            ],
            sizes: ['S', 'M', 'L'],
            colors: ['Black', 'Stone']
        },
        {
            id: 'silk-cami-top',
            name: 'Silk Cami Top',
            price: 75.0,
            category: 'Tops',
            description: 'Minimal silk cami with adjustable straps for effortless elegance.',
            images: [
                'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1200',
                'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200'
            ],
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['Ivory', 'Black']
        },
        {
            id: 'pleated-midi-skirt',
            name: 'Pleated Midi Skirt',
            price: 110.0,
            category: 'Skirts',
            description: 'Soft pleats with fluid movement and a flattering waistline.',
            images: [
                'https://images.unsplash.com/photo-1475179593777-bd12fd56b7bc?auto=format&fit=crop&q=80&w=1200'
            ],
            sizes: ['S', 'M', 'L'],
            colors: ['Champagne']
        },
        {
            id: 'classic-trouser',
            name: 'Classic Trouser',
            price: 130.0,
            category: 'Pants',
            description: 'High-waisted tailored trouser with a sleek, elongated silhouette.',
            images: [
                'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200'
            ],
            sizes: ['S', 'M', 'L', 'XL'],
            colors: ['Black', 'Beige']
        },
        {
            id: 'statement-clutch',
            name: 'Statement Clutch',
            price: 95.0,
            category: 'Accessories',
            description: 'Minimal clutch with metallic accents designed for evening wear.',
            images: [
                'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200'
            ],
            sizes: ['One Size'],
            colors: ['Gold']
        },
        {
            id: 'satin-slip-dress',
            name: 'Satin Slip Dress',
            price: 160.0,
            category: 'Dresses',
            description: 'Glossy satin slip with a bias cut for a fluid, elegant fit.',
            images: [
                'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=1200'
            ],
            sizes: ['XS', 'S', 'M', 'L'],
            colors: ['Pearl', 'Black']
        }
    ];

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [qty, setQty] = useState(1);
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [selectedImage, setSelectedImage] = useState('');

    useEffect(() => {
        let isMounted = true;
        setLoading(true);
        setError('');

        const timer = setTimeout(() => {
            if (!isMounted) return;
            const found = products.find(item => item.id === id);

            if (!found) {
                setError('Product not found.');
                setProduct(null);
                setLoading(false);
                return;
            }

            setProduct(found);
            setSelectedSize(found.sizes[0] || '');
            setSelectedColor(found.colors[0] || '');
            setSelectedImage(found.images[0] || '');
            setLoading(false);
        }, 450);

        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [id]);

    const handleAddToCart = () => {
        if (!product) return;
        addToCart({
            product: product.id,
            name: product.name,
            image: product.images[0],
            price: product.price,
        }, qty, { size: selectedSize, color: selectedColor });
        alert('Added to cart!');
    };

    return (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <Link to="/shop" className="text-gray-500 hover:text-primary mb-8 inline-block">&larr; Back to Shop</Link>

            {loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 animate-pulse">
                    <div className="h-[520px] bg-gray-100 rounded-lg" />
                    <div>
                        <div className="h-10 bg-gray-100 rounded w-2/3 mb-4" />
                        <div className="h-6 bg-gray-100 rounded w-32 mb-6" />
                        <div className="h-24 bg-gray-100 rounded mb-8" />
                        <div className="h-10 bg-gray-100 rounded w-56 mb-6" />
                        <div className="h-12 bg-gray-100 rounded" />
                    </div>
                </div>
            )}

            {!loading && error && (
                <div className="border border-red-200 bg-red-50 text-red-700 px-6 py-4 rounded-lg">
                    {error}
                </div>
            )}

            {!loading && product && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Gallery */}
                    <div>
                        <div className="bg-gray-100 rounded-lg overflow-hidden shadow-sm">
                            <img
                                src={selectedImage}
                                alt={product.name}
                                className="w-full h-[520px] object-cover"
                            />
                        </div>
                        <div className="mt-4 grid grid-cols-4 gap-3">
                            {product.images.map((img) => (
                                <button
                                    key={img}
                                    onClick={() => setSelectedImage(img)}
                                    className={`rounded-lg overflow-hidden border ${selectedImage === img ? 'border-primary' : 'border-transparent'} focus:outline-none`}
                                >
                                    <img src={img} alt={product.name} className="h-24 w-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Details */}
                    <div>
                        <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">{product.category}</p>
                        <h1 className="text-4xl font-serif font-bold text-primary mb-4">{product.name}</h1>
                        <p className="text-2xl font-semibold text-text mb-6">${product.price.toFixed(2)}</p>
                        <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

                        {/* Size */}
                        <div className="mb-6">
                            <label className="block text-gray-700 font-bold mb-2">Size</label>
                            <div className="flex flex-wrap gap-3">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 border rounded-md text-sm font-semibold ${selectedSize === size ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:border-primary'}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Color */}
                        <div className="mb-6">
                            <label className="block text-gray-700 font-bold mb-2">Color</label>
                            <div className="flex flex-wrap gap-3">
                                {product.colors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`px-4 py-2 border rounded-md text-sm font-semibold ${selectedColor === color ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:border-primary'}`}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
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
            )}
        </div>
    );
};

export default ProductDetailsPage;

import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

const FilterDropdown = ({ label, options }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState([]);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleToggle = (option) => {
        setSelected(prev =>
            prev.includes(option)
                ? prev.filter(item => item !== option)
                : [...prev, option]
        );
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-white border border-gray-300 px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:border-gray-400 transition-colors focus:outline-none focus:border-primary flex items-center gap-2"
            >
                {label}
                <svg
                    className={`fill-current h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                >
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 shadow-lg z-50 min-w-[200px]">
                    <div className="py-2">
                        {options.map((option, idx) => (
                            <label
                                key={idx}
                                className="flex items-center px-4 py-2.5 hover:bg-gray-50 cursor-pointer"
                            >
                                <input
                                    type="checkbox"
                                    checked={selected.includes(option)}
                                    onChange={() => handleToggle(option)}
                                    className="w-4 h-4 border-2 border-gray-300 rounded-sm cursor-pointer"
                                />
                                <span className="ml-3 text-sm font-medium text-gray-900 uppercase tracking-wider">
                                    {option}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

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

const ShopPage = () => {
    return (
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-serif font-bold text-primary mb-8 text-center">Shop All</h1>

            {/* Filter Bar */}
            <div className="mb-8">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                    {/* Product Type Filter */}
                    <FilterDropdown
                        label="Product Type"
                        options={['Dresses', 'Tops', 'Skirts', 'Accessories', 'Pants', 'Jackets']}
                    />

                    {/* Color Filter */}
                    <FilterDropdown
                        label="Color"
                        options={['Black', 'White', 'Red', 'Blue', 'Pink', 'Beige', 'Green']}
                    />

                    {/* Size Filter */}
                    <FilterDropdown
                        label="Size"
                        options={['XS', 'S', 'M', 'L', 'XL', 'XXL']}
                    />

                    {/* Sleeve Filter */}
                    <FilterDropdown
                        label="Sleeve"
                        options={['Sleeveless', 'Short', '3/4', 'Long']}
                    />

                    {/* Length Filter */}
                    <FilterDropdown
                        label="Length"
                        options={['Mini', 'Midi', 'Maxi', 'Knee Length']}
                    />

                    {/* Sort By - Aligned to the right */}
                    <div className="relative ml-auto">
                        <select className="appearance-none bg-white border border-gray-300 px-4 py-2.5 pr-10 text-sm font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:border-gray-400 transition-colors focus:outline-none focus:border-primary">
                            <option>Sort By: Featured</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Newest</option>
                            <option>Best Selling</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-600">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Product Count */}
                <div className="text-sm text-gray-600 font-medium tracking-wider">
                    178 PRODUCTS
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className="group bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition"
                    >
                        <div className="h-80 bg-gray-100 overflow-hidden">
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="font-serif font-bold text-lg text-primary mb-1">{product.name}</h3>
                            <p className="text-gray-500 text-sm mb-2">{product.category}</p>
                            <div className="flex justify-between items-center">
                                <span className="font-bold text-text">${product.price.toFixed(2)}</span>
                                <span className="text-primary group-hover:text-accent text-sm font-semibold">View Details</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ShopPage;

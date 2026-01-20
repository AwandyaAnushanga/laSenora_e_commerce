import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTrash } from 'react-icons/fa';

const CartPage = () => {
    const { cartItems, removeFromCart } = useCart();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    const checkoutHandler = () => {
        navigate('/login?redirect=shipping');
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-serif font-bold text-primary mb-8">Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-xl text-gray-500 mb-6">Your cart is empty.</p>
                    <Link to="/shop" className="btn-primary">Go Shopping</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.product} className="flex items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded" />
                                <div className="ml-4 flex-grow">
                                    <Link to={`/product/${item.product}`} className="text-lg font-bold text-primary hover:underline">{item.name}</Link>
                                    <p className="text-gray-500 text-sm">Size: {item.variant.size}</p>
                                    <p className="font-semibold text-text">${item.price}</p>
                                </div>
                                <div className="flex items-center">
                                    <span className="mx-4 text-gray-700">Qty: {item.qty}</span>
                                    <button onClick={() => removeFromCart(item.product)} className="text-red-500 hover:text-red-700">
                                        <FaTrash />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="md:col-span-1">
                        <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
                            <h2 className="text-xl font-bold text-primary mb-6">Order Summary</h2>
                            <div className="flex justify-between mb-4 text-lg">
                                <span>Subtotal</span>
                                <span className="font-bold">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between mb-4 text-gray-500">
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <hr className="my-4 border-gray-200" />
                            <div className="flex justify-between mb-6 text-xl font-bold text-primary">
                                <span>Total</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <button
                                onClick={checkoutHandler}
                                className="w-full btn-primary bg-primary text-white hover:bg-black py-3 rounded icon-link justify-center"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;

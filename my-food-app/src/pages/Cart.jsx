import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { formatPrice } from '../utils/helpers';
import { ArrowLeft, CreditCard, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

const Cart = () => {
    const { cart, subtotal, vat, total, cartCount } = useCart();

    if (cartCount === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center"
                >
                    <div className="bg-white p-10 rounded-full shadow-lg mb-8 inline-block">
                        <ShoppingBag size={64} className="text-gray-300" />
                    </div>
                    <h2 className="text-3xl font-black text-gray-800 mb-4">Your cart is empty</h2>
                    <p className="text-gray-500 mb-8 max-w-sm mx-auto">Looks like you haven't added any of our delicious Nigerian dishes to your cart yet.</p>
                    <Link to="/menu" className="bg-primary text-white font-bold px-8 py-4 rounded-2xl hover:bg-primary-light transition-all shadow-xl inline-block">
                        Explore Menu
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/menu" className="inline-flex items-center gap-2 text-primary font-bold mb-8 hover:underline">
                    <ArrowLeft size={18} /> Back to Menu
                </Link>

                <h1 className="text-4xl font-black text-primary mb-10">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items List */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
                            {cart.map(item => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 sticky top-24">
                            <h3 className="text-xl font-bold text-gray-800 mb-6 pb-6 border-b border-gray-100">Order Summary</h3>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-500">
                                    <span>Subtotal ({cartCount} items)</span>
                                    <span className="font-bold">{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>VAT (7.5%)</span>
                                    <span className="font-bold">{formatPrice(vat)}</span>
                                </div>
                                <div className="flex justify-between text-gray-500">
                                    <span>Delivery Fee</span>
                                    <span className="text-green-500 font-bold">FREE</span>
                                </div>
                                <div className="flex justify-between text-xl font-black text-gray-800 pt-4 border-t border-gray-100">
                                    <span>Total</span>
                                    <span className="text-primary">{formatPrice(total)}</span>
                                </div>
                            </div>

                            <Link
                                to="/checkout"
                                className="w-full bg-accent text-primary font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-accent-light transition-all shadow-xl active:scale-95"
                            >
                                <CreditCard size={20} /> Checkout Now
                            </Link>

                            <p className="text-center text-xs text-gray-400 mt-6">
                                Secure checkout powered by FoodRite.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;

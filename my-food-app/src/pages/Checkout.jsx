import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import InputField from '../components/InputField';
import { formatPrice } from '../utils/helpers';
import { sendEmail } from '../utils/emailService';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Truck, MapPin, Phone, CreditCard } from 'lucide-react';

const Checkout = () => {
    const { cart, subtotal, vat, total, clearCart } = useCart();
    const { user } = useAuth();
    const { placeOrder } = useOrders();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        address: '',
        phone: '',
        city: 'Lagos',
        paymentMethod: 'card'
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            const order = placeOrder(user.id, cart, total, formData);
            sendEmail('paymentSuccess', { amount: total });
            setIsProcessing(false);
            setShowSuccess(true);
            clearCart();
        }, 2000);
    };

    if (showSuccess) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-white p-12 rounded-3xl shadow-2xl max-w-lg text-center border-t-8 border-primary"
                >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle className="text-green-500" size={48} />
                    </div>
                    <h2 className="text-3xl font-black text-gray-800 mb-4">Order Successful!</h2>
                    <p className="text-gray-500 mb-8">
                        Thank you for your order. We've sent a confirmation email to <span className="font-bold text-primary">{user.email}</span>. Your food will be with you shortly!
                    </p>
                    <div className="flex flex-col gap-4">
                        <button
                            onClick={() => navigate('/orders')}
                            className="bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary-light transition-all shadow-lg"
                        >
                            Track My Order
                        </button>
                        <button
                            onClick={() => navigate('/menu')}
                            className="text-primary font-bold hover:underline"
                        >
                            Back to Menu
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-5xl mx-auto px-4">
                <h1 className="text-4xl font-black text-primary mb-10">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Delivery Form */}
                    <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
                        <h3 className="text-xl font-bold flex items-center gap-2 mb-8">
                            <Truck className="text-primary" /> Delivery Details
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <InputField
                                label="Full Name"
                                value={user?.fullName}
                                disabled
                            />
                            <InputField
                                label="Delivery Address"
                                placeholder="No. 24, Admiralty Way, Lekki Phase 1"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                required
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <InputField
                                    label="Phone Number"
                                    placeholder="08012345678"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    required
                                />
                                <InputField
                                    label="City"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="mt-8">
                                <h4 className="font-bold mb-4">Payment Method</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div
                                        onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-gray-100'}`}
                                    >
                                        <CreditCard className={formData.paymentMethod === 'card' ? 'text-primary' : 'text-gray-400'} />
                                        <p className={`mt-2 font-bold ${formData.paymentMethod === 'card' ? 'text-primary' : 'text-gray-600'}`}>Pay with Card</p>
                                    </div>
                                    <div
                                        onClick={() => setFormData({ ...formData, paymentMethod: 'delivery' })}
                                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.paymentMethod === 'delivery' ? 'border-primary bg-primary/5' : 'border-gray-100'}`}
                                    >
                                        <Truck className={formData.paymentMethod === 'delivery' ? 'text-primary' : 'text-gray-400'} />
                                        <p className={`mt-2 font-bold ${formData.paymentMethod === 'delivery' ? 'text-primary' : 'text-gray-600'}`}>Pay on Delivery</p>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isProcessing || !formData.address || !formData.phone}
                                className="w-full bg-primary text-white font-black py-4 rounded-2xl mt-8 hover:bg-primary-light transition-all shadow-xl disabled:opacity-50 flex items-center justify-center gap-3"
                            >
                                {isProcessing ? (
                                    <><span className="animate-spin text-xl">⏳</span> Processing Order...</>
                                ) : (
                                    <>Complete Payment ({formatPrice(total)})</>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Cart Summary Snippet */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-3xl shadow-sm p-8 border border-gray-100">
                            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                                {cart.map(item => (
                                    <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                                        <div className="flex gap-3">
                                            <span className="font-bold text-primary">{item.quantity}x</span>
                                            <span className="text-gray-700">{item.name}</span>
                                        </div>
                                        <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 pt-6 border-t-2 border-dashed border-gray-100 space-y-2">
                                <div className="flex justify-between items-center text-gray-600">
                                    <span>Subtotal</span>
                                    <span className="font-bold">{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between items-center text-gray-600">
                                    <span>VAT (7.5%)</span>
                                    <span className="font-bold">{formatPrice(vat)}</span>
                                </div>
                                <div className="flex justify-between items-center text-2xl font-black text-primary pt-2 border-t border-gray-100">
                                    <span>Total</span>
                                    <span>{formatPrice(total)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;

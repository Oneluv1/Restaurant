import React from 'react';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import OrderStatusBadge from '../components/OrderStatusBadge';
import { formatPrice, formatDate } from '../utils/helpers';
import { ShoppingBag, Clock, MapPin, Truck, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Orders = () => {
    const { user } = useAuth();
    const { getUserOrders } = useOrders();
    const userOrders = getUserOrders(user?.id);

    if (userOrders.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
                <div className="text-center bg-white p-12 rounded-3xl shadow-lg max-w-sm">
                    <div className="text-6xl mb-6 opacity-20">📦</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">No orders yet</h2>
                    <p className="text-gray-500 mb-8">When you place orders, they will appear here for tracking.</p>
                    <a href="/menu" className="bg-primary text-white font-bold px-8 py-4 rounded-xl hover:bg-primary-light">Start Ordering</a>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4">
                <h1 className="text-4xl font-black text-primary mb-10">My Orders</h1>

                <div className="space-y-8">
                    {userOrders.map((order, idx) => (
                        <motion.div
                            key={order.orderId}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
                        >
                            <div className="bg-gray-50 px-8 py-4 flex flex-wrap justify-between items-center gap-4 border-b border-gray-100">
                                <div className="flex items-center gap-6">
                                    <div>
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Order ID</p>
                                        <p className="font-bold text-gray-800">#{order.orderId}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Placed on</p>
                                        <p className="text-gray-800">{formatDate(order.createdAt)}</p>
                                    </div>
                                </div>
                                <OrderStatusBadge status={order.status} />
                            </div>

                            <div className="p-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                            <ShoppingBag size={18} className="text-primary" /> Items
                                        </h4>
                                        <div className="space-y-2">
                                            {order.items.map(item => (
                                                <div key={item.id} className="flex justify-between text-sm">
                                                    <span className="text-gray-600">{item.quantity}x {item.name}</span>
                                                    <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
                                            <span className="font-bold text-gray-800">Total Paid</span>
                                            <span className="text-xl font-black text-primary">{formatPrice(order.totalAmount)}</span>
                                        </div>
                                    </div>

                                    <div className="bg-primary/5 rounded-2xl p-6">
                                        <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                            <Truck size={18} className="text-primary" /> Delivery Detail
                                        </h4>
                                        <div className="space-y-3 text-sm">
                                            <p className="flex items-start gap-2 text-gray-600">
                                                <MapPin size={16} className="text-gray-400 shrink-0 mt-1" />
                                                {order.deliveryDetails.address}, {order.deliveryDetails.city}
                                            </p>
                                            <p className="flex items-center gap-2 text-gray-600">
                                                <Phone size={16} className="text-gray-400 shrink-0" />
                                                {order.deliveryDetails.phone}
                                            </p>
                                            <p className="flex items-center gap-2 text-gray-600">
                                                <Clock size={16} className="text-gray-400 shrink-0" />
                                                ETA: 35 - 45 Minutes
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Orders;

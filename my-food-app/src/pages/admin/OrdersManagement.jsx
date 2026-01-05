import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import { formatPrice, formatDate } from '../../utils/helpers';
import { Check, X, Eye, Package, Users, BarChart, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const OrdersManagement = () => {
    const { orders, updateOrderStatus } = useOrders();
    const [filter, setFilter] = useState('All');

    const filteredOrders = filter === 'All' ? orders : orders.filter(o => o.status === filter);

    // Stats
    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status === 'Pending').length,
        approved: orders.filter(o => o.status === 'Approved').length,
        revenue: orders.filter(o => o.status === 'Approved').reduce((acc, curr) => acc + curr.totalAmount, 0)
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-black text-primary mb-8">Admin Dashboard</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><Package className="text-blue-500" /></div>
                    <p className="text-gray-500 text-sm font-bold">Total Orders</p>
                    <p className="text-3xl font-black">{stats.total}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="bg-yellow-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><Clock className="text-yellow-600" /></div>
                    <p className="text-gray-500 text-sm font-bold">Pending Orders</p>
                    <p className="text-3xl font-black">{stats.pending}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="bg-green-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><Check className="text-green-500" /></div>
                    <p className="text-gray-500 text-sm font-bold">Approved Orders</p>
                    <p className="text-3xl font-black">{stats.approved}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="bg-primary/5 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><BarChart className="text-primary" /></div>
                    <p className="text-gray-500 text-sm font-bold">Total Revenue</p>
                    <p className="text-3xl font-black">{formatPrice(stats.revenue)}</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Recent Orders</h2>
                    <div className="flex gap-2">
                        {['All', 'Pending', 'Approved', 'Cancelled'].map(s => (
                            <button
                                key={s}
                                onClick={() => setFilter(s)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${filter === s ? 'bg-primary text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100 text-gray-400 text-xs uppercase font-bold tracking-widest">
                            <tr>
                                <th className="px-8 py-4">Order ID</th>
                                <th className="px-8 py-4">User</th>
                                <th className="px-8 py-4">Total</th>
                                <th className="px-8 py-4">Status</th>
                                <th className="px-8 py-4">Date</th>
                                <th className="px-8 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredOrders.map(order => (
                                <tr key={order.orderId} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-4 font-bold text-gray-800">#{order.orderId}</td>
                                    <td className="px-8 py-4">
                                        <p className="font-medium text-gray-800">{order.userId ? "Registered User" : "Guest"}</p>
                                        <p className="text-xs text-gray-400">{order.deliveryDetails.phone}</p>
                                    </td>
                                    <td className="px-8 py-4 font-black text-primary">{formatPrice(order.totalAmount)}</td>
                                    <td className="px-8 py-4"><OrderStatusBadge status={order.status} /></td>
                                    <td className="px-8 py-4 text-sm text-gray-500">{formatDate(order.createdAt)}</td>
                                    <td className="px-8 py-4">
                                        <div className="flex gap-2">
                                            {order.status === 'Pending' && (
                                                <>
                                                    <button
                                                        onClick={() => updateOrderStatus(order.orderId, 'Approved')}
                                                        className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 shadow-sm"
                                                        title="Approve Order"
                                                    >
                                                        <Check size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => updateOrderStatus(order.orderId, 'Cancelled')}
                                                        className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 shadow-sm"
                                                        title="Cancel Order"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </>
                                            )}
                                            <button className="bg-gray-100 text-gray-600 p-2 rounded-lg hover:bg-gray-200" title="View Details">
                                                <Eye size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredOrders.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center py-20 text-gray-400 font-medium">No orders found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default OrdersManagement;

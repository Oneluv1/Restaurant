import React, { useState } from 'react';
import OrdersManagement from './OrdersManagement';
import UsersManagement from './UsersManagement';
import { Package, Users, LogOut, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('orders');

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
            {/* Admin Sidebar */}
            <div className="w-full md:w-64 bg-primary text-white p-6 shadow-2xl z-20">
                <div className="mb-10 text-center md:text-left">
                    <Link to="/" className="text-2xl font-black italic tracking-tighter">
                        <span className="text-accent">Food</span>Rite <span className="text-[10px] not-italic font-bold uppercase tracking-widest bg-accent text-primary px-2 py-0.5 rounded ml-1">Admin</span>
                    </Link>
                </div>

                <nav className="space-y-2">
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all font-bold ${activeTab === 'orders' ? 'bg-white text-primary shadow-lg' : 'hover:bg-primary-light text-gray-300'}`}
                    >
                        <div className="flex items-center gap-3">
                            <Package size={20} /> Orders
                        </div>
                        {activeTab === 'orders' && <ChevronRight size={16} />}
                    </button>

                    <button
                        onClick={() => setActiveTab('users')}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all font-bold ${activeTab === 'users' ? 'bg-white text-primary shadow-lg' : 'hover:bg-primary-light text-gray-300'}`}
                    >
                        <div className="flex items-center gap-3">
                            <Users size={20} /> Customers
                        </div>
                        {activeTab === 'users' && <ChevronRight size={16} />}
                    </button>
                </nav>

                <div className="mt-auto pt-10 border-t border-primary-light">
                    <Link to="/" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors font-bold text-sm">
                        <LogOut size={18} /> Exit Dashboard
                    </Link>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto max-h-screen">
                {activeTab === 'orders' ? <OrdersManagement /> : <UsersManagement />}
            </div>
        </div>
    );
};

export default AdminDashboard;

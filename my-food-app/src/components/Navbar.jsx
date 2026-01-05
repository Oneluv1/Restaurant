import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, LogOut, LayoutDashboard, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const { cartCount } = useCart();
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-primary text-white sticky top-0 z-50 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-bold tracking-tight flex items-center">
                            <span className="text-accent">Food</span>Rite
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <Link to="/" className="hover:text-accent px-3 py-2 transition-colors">Home</Link>
                            <Link to="/menu" className="hover:text-accent px-3 py-2 transition-colors">Menu</Link>
                            {isAuthenticated && (
                                <Link to="/orders" className="hover:text-accent px-3 py-2 transition-colors">My Orders</Link>
                            )}
                            {user?.role === 'admin' && (
                                <Link to="/admin" className="flex items-center gap-1 hover:text-accent px-3 py-2 transition-colors">
                                    <LayoutDashboard size={18} /> Admin
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 hover:bg-primary-light rounded-full transition-colors text-yellow-300 hover:text-yellow-100"
                            title="Toggle Dark Mode"
                        >
                            {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
                        </button>
                        <Link to="/cart" className="relative p-2 hover:bg-primary-light rounded-full transition-colors">
                            <ShoppingCart size={22} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-accent text-primary font-bold text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                <Link to="/profile" className="flex items-center gap-2 hover:text-accent transition-colors">
                                    {user.profileImage ? (
                                        <img src={user.profileImage} alt="Profile" className="h-8 w-8 rounded-full object-cover border-2 border-accent" />
                                    ) : (
                                        <User size={22} />
                                    )}
                                    <span className="text-sm font-medium">{user.fullName.split(' ')[0]}</span>
                                </Link>
                                <button onClick={handleLogout} className="p-2 hover:bg-primary-light rounded-full transition-colors">
                                    <LogOut size={22} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="bg-accent text-primary px-4 py-2 rounded-lg font-bold hover:bg-accent-light transition-colors">
                                Login
                            </Link>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 hover:bg-primary-light rounded-full transition-colors text-yellow-300"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <Link to="/cart" className="relative p-2">
                            <ShoppingCart size={22} />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-accent text-primary font-bold text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md hover:bg-primary-light focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-primary-dark">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" className="block px-3 py-2 rounded-md hover:bg-primary-light" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/menu" className="block px-3 py-2 rounded-md hover:bg-primary-light" onClick={() => setIsOpen(false)}>Menu</Link>
                        {isAuthenticated && (
                            <Link to="/orders" className="block px-3 py-2 rounded-md hover:bg-primary-light" onClick={() => setIsOpen(false)}>My Orders</Link>
                        )}
                        {user?.role === 'admin' && (
                            <Link to="/admin" className="block px-3 py-2 rounded-md hover:bg-primary-light text-accent" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
                        )}
                        {isAuthenticated ? (
                            <>
                                <Link to="/profile" className="block px-3 py-2 rounded-md hover:bg-primary-light" onClick={() => setIsOpen(false)}>Profile</Link>
                                <button onClick={handleLogout} className="w-full text-left block px-3 py-2 rounded-md hover:bg-primary-light">Logout</button>
                            </>
                        ) : (
                            <Link to="/login" className="block px-3 py-2 rounded-md bg-accent text-primary font-bold" onClick={() => setIsOpen(false)}>Login</Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;

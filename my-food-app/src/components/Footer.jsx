import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary-dark text-gray-300">
            <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-2xl font-bold text-white mb-4">
                            <span className="text-accent">Food</span>Rite
                        </h2>
                        <p className="mb-4 max-w-sm">
                            Authentic Nigerian local dishes prepared with love and delivered to your doorstep. Experience the taste of home with FoodRite.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-accent transition-colors"><Facebook /></a>
                            <a href="#" className="hover:text-accent transition-colors"><Instagram /></a>
                            <a href="#" className="hover:text-accent transition-colors"><Twitter /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="/" className="hover:text-accent transition-colors">Home</a></li>
                            <li><a href="/menu" className="hover:text-accent transition-colors">Menu</a></li>
                            <li><a href="/cart" className="hover:text-accent transition-colors">Shopping Cart</a></li>
                            <li><a href="/orders" className="hover:text-accent transition-colors">Track Orders</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact Us</h3>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2"><MapPin size={18} /> Victoria Island, Lagos</li>
                            <li className="flex items-center gap-2"><Phone size={18} /> +234 800 FOODRITE</li>
                            <li className="flex items-center gap-2"><Mail size={18} /> hello@foodrite.com</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} FoodRite Nigerian Restaurant. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

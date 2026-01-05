import React from 'react';
import { Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import { motion } from 'framer-motion';

const FoodCard = ({ food }) => {
    const { addToCart } = useCart();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700 group"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={food.image}
                    alt={food.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                    {food.category}
                </div>
            </div>

            <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">{food.name}</h3>
                <p className="text-gray-500 dark:text-gray-300 text-sm mb-4 line-clamp-2 h-10">{food.description}</p>

                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-black text-primary dark:text-accent">{formatPrice(food.price)}</span>
                    <button
                        onClick={() => addToCart(food)}
                        className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl hover:bg-primary-light transition-colors shadow-sm active:scale-95"
                    >
                        <Plus size={18} />
                        <span className="font-bold text-sm">Add</span>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default FoodCard;

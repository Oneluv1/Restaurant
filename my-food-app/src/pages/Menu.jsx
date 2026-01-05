import React, { useState } from 'react';
import { foods } from '../data/foods';
import FoodCard from '../components/FoodCard';
import { Search, Filter } from 'lucide-react';

const Menu = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...new Set(foods.map(f => f.category))];

    const filteredFoods = foods.filter(food => {
        const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            food.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-primary dark:text-accent mb-2">Our Menu</h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium">Explore over 20+ delicious Nigerian local dishes.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search food..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 pr-6 py-3 rounded-2xl border-none shadow-md focus:ring-4 focus:ring-primary-light w-full sm:w-64 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500"
                            />
                        </div>

                        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-6 py-3 rounded-2xl whitespace-nowrap font-bold transition-all ${selectedCategory === cat
                                        ? 'bg-primary text-white shadow-lg'
                                        : 'bg-white text-gray-600 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {filteredFoods.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredFoods.map(food => (
                            <FoodCard key={food.id} food={food} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4">🍲</div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No food found</h3>
                        <p className="text-gray-500 dark:text-gray-400">Try searching for something else or change the category.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Menu;

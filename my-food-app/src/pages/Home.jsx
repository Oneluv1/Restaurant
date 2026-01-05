import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Clock, Utensils } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[85vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/hero_nigerian_food.png"
                        alt="Hero Background"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-2xl"
                    >
                        <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Welcome to FoodRite</span>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                            Traditional Taste, <br />
                            <span className="text-accent underline decoration-white">Modern</span> Service.
                        </h1>
                        <p className="text-lg md:text-xl mb-8 text-gray-200">
                            The best Nigerian delicacies delivered hot and fresh. From smoky Jollof to pound yam, we bring the kitchen to your doorstep.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/menu"
                                className="bg-accent hover:bg-accent-light text-primary font-bold px-8 py-4 rounded-xl flex items-center gap-2 transition-all transform hover:scale-105 shadow-xl"
                            >
                                Order Now <ArrowRight size={20} />
                            </Link>
                            <Link
                                to="/login"
                                className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl transition-all"
                            >
                                Join Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 bg-secondary-dark dark:bg-gray-800 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-black text-primary dark:text-accent mb-4">Why FoodRite?</h2>
                        <div className="w-20 h-1.5 bg-accent mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { icon: <Utensils className="text-accent" size={32} />, title: "Authentic Recipes", desc: "Our chefs use traditional methods and local ingredients for that real home taste." },
                            { icon: <Clock className="text-accent" size={32} />, title: "Fast Delivery", desc: "We understand hunger. Our riders are optimized to get to you in under 45 minutes." },
                            { icon: <Star className="text-accent" size={32} />, title: "Premium Quality", desc: "Hygiene and quality are our top priorities. Every meal is a masterpiece." }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white dark:bg-gray-700 p-8 rounded-3xl shadow-lg border border-gray-50 dark:border-gray-600 flex flex-col items-center text-center transition-colors"
                            >
                                <div className="bg-primary/5 p-4 rounded-2xl mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 dark:text-white">{feature.title}</h3>
                                <p className="text-gray-500 dark:text-gray-300">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-black mb-6">Ready to satisfy your cravings?</h2>
                    <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                        Join thousands of food lovers enjoying the best Nigerian dishes in the city.
                    </p>
                    <Link
                        to="/signup"
                        className="bg-accent text-primary text-lg font-bold px-10 py-5 rounded-2xl hover:bg-accent-light transition-all shadow-2xl"
                    >
                        Create Your Account
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;

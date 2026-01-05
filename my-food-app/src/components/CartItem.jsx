import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();

    return (
        <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
            <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-xl object-cover shadow-sm"
            />

            <div className="flex-1">
                <h4 className="font-bold text-gray-800">{item.name}</h4>
                <p className="text-primary font-bold">{formatPrice(item.price)}</p>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-1 hover:bg-white rounded-md transition-colors"
                >
                    <Minus size={16} />
                </button>
                <span className="font-bold w-6 text-center">{item.quantity}</span>
                <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-1 hover:bg-white rounded-md transition-colors"
                >
                    <Plus size={16} />
                </button>
            </div>

            <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 p-2 transition-colors"
            >
                <Trash2 size={20} />
            </button>
        </div>
    );
};

export default CartItem;

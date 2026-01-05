import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStorage, setStorage } from '../utils/storage';
import { generateId } from '../utils/helpers';
import { sendEmail } from '../utils/emailService';

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
    const [orders, setOrders] = useState(getStorage('orders') || []);

    useEffect(() => {
        setStorage('orders', orders);
    }, [orders]);

    const placeOrder = (userId, items, totalAmount, deliveryDetails) => {
        const newOrder = {
            orderId: generateId(),
            userId,
            items,
            totalAmount,
            deliveryDetails,
            status: "Pending",
            createdAt: new Date().toISOString()
        };

        setOrders(prev => [newOrder, ...prev]);
        sendEmail('orderPlaced', { orderId: newOrder.orderId, totalAmount: newOrder.totalAmount });
        return newOrder;
    };

    const updateOrderStatus = (orderId, status) => {
        setOrders(prev => prev.map(order => {
            if (order.orderId === orderId) {
                const updatedOrder = { ...order, status };
                if (status === 'Approved') sendEmail('orderApproved', { orderId: order.orderId });
                if (status === 'Cancelled') sendEmail('orderCancelled', { orderId: order.orderId });
                return updatedOrder;
            }
            return order;
        }));
    };

    const getUserOrders = (userId) => {
        return orders.filter(o => o.userId === userId);
    };

    return (
        <OrderContext.Provider value={{ orders, placeOrder, updateOrderStatus, getUserOrders }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => useContext(OrderContext);

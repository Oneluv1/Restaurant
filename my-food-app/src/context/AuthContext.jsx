import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStorage, setStorage } from '../utils/storage';
import { sendEmail } from '../utils/emailService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(getStorage('user') || null);
    const [isAuthenticated, setIsAuthenticated] = useState(!!getStorage('user'));

    useEffect(() => {
        // Seed initial users if none exist
        const users = getStorage('users') || [];
        if (users.length === 0) {
            const demoUsers = [
                {
                    id: 'admin-1',
                    fullName: 'Admin FoodRite',
                    email: 'admin@foodrite.com',
                    password: 'Admin@123!',
                    role: 'admin',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'user-1',
                    fullName: 'Chidi Adebayo',
                    email: 'user@foodrite.com',
                    password: 'User@123!',
                    role: 'customer',
                    createdAt: new Date().toISOString()
                }
            ];
            setStorage('users', demoUsers);
        }
    }, []);

    const signup = (userData) => {
        // Check if user exists
        const users = getStorage('users') || [];
        if (users.find(u => u.email === userData.email)) {
            throw new Error("User already exists");
        }

        const newUser = { ...userData, id: Date.now().toString(), role: userData.email.includes('admin') ? 'admin' : 'customer' };
        users.push(newUser);
        setStorage('users', users);

        sendEmail('signup', { name: newUser.fullName });
        return true;
    };

    const login = (email, password) => {
        const users = getStorage('users') || [];
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            setUser(foundUser);
            setIsAuthenticated(true);
            setStorage('user', foundUser);
            return foundUser;
        } else {
            throw new Error("Invalid credentials");
        }
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('user');
    };

    const updateProfile = (updatedData) => {
        const updatedUser = { ...user, ...updatedData };
        setUser(updatedUser);
        setStorage('user', updatedUser);

        // Also update in users list
        const users = getStorage('users') || [];
        const index = users.findIndex(u => u.id === user.id);
        if (index !== -1) {
            users[index] = updatedUser;
            setStorage('users', users);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, signup, login, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

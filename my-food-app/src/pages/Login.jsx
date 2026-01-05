import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import { motion } from 'framer-motion';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');

    const from = location.state?.from?.pathname || "/";

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            const user = login(formData.email, formData.password);
            if (user.role === 'admin') {
                navigate('/admin', { replace: true });
            } else {
                navigate('/', { replace: true });
            }
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10"
            >
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-black text-primary italic">FoodRite</h2>
                    <h3 className="mt-2 text-xl font-bold text-gray-800">Welcome Back</h3>
                    <p className="mt-1 text-gray-500">Log in to your account</p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    {error && <div className="p-3 bg-red-50 text-red-500 rounded-lg text-sm font-medium">{error}</div>}

                    <InputField label="Email Address" name="email" value={formData.email} onChange={handleChange} placeholder="email@example.com" />
                    <InputField label="Password" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" />

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 text-gray-600">
                            <input type="checkbox" className="rounded text-primary border-gray-300 focus:ring-primary" />
                            Remember me
                        </label>
                        <Link to="/forgot-password" className="text-primary font-bold hover:underline">Forgot Password?</Link>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-light transition-all transform hover:scale-[1.02] shadow-lg mt-6"
                    >
                        Login
                    </button>
                </form>

                <div className="mt-8 pt-8 border-t border-gray-100">
                    <p className="text-center text-sm text-gray-500">
                        Don't have an account?{' '}
                        <Link to="/signup" className="font-bold text-primary hover:text-primary-light">Sign up for free</Link>
                    </p>
                </div>

                <div className="mt-6 bg-gray-50 p-4 rounded-xl text-xs text-gray-400">
                    <p className="font-bold mb-1">Demo Accounts:</p>
                    <p>Admin: admin@foodrite.com / Admin@123!</p>
                    <p>User: user@foodrite.com / User@123!</p>
                    <p className="mt-1 italic">* You can also signup with any email containing "admin" to become an admin.</p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import InputField from '../components/InputField';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail } from 'lucide-react';
import { sendEmail } from '../utils/emailService';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            sendEmail('forgotPassword', { email }); // We might need to handle this type in emailService
            setIsLoading(false);
            setIsSubmitted(true);
        }, 1500);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 text-center"
                >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Mail className="text-green-600" size={32} />
                    </div>
                    <h2 className="text-2xl font-black text-gray-800 mb-4">Check your email</h2>
                    <p className="text-gray-500 mb-8">
                        We've sent password reset instructions to <span className="font-bold text-gray-800">{email}</span>
                    </p>
                    <Link
                        to="/login"
                        className="w-full block bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-light transition-all shadow-lg"
                    >
                        Back to Login
                    </Link>
                    <div className="mt-6 text-sm text-gray-400">
                        Didn't receive the email? <button onClick={() => setIsSubmitted(false)} className="text-primary font-bold hover:underline">Click to retry</button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10"
            >
                <Link to="/login" className="inline-flex items-center gap-2 text-gray-400 hover:text-primary mb-8 font-bold text-sm transition-colors">
                    <ArrowLeft size={16} /> Back to Login
                </Link>

                <div className="mb-8">
                    <h2 className="text-3xl font-black text-primary italic">FoodRite</h2>
                    <h3 className="mt-2 text-xl font-bold text-gray-800">Forgot Password?</h3>
                    <p className="mt-1 text-gray-500">Enter your email to reset your password.</p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                    <InputField
                        label="Email Address"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        required
                    />

                    <button
                        type="submit"
                        disabled={isLoading || !email}
                        className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-light transition-all transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >
                        {isLoading ? (
                            <><span className="animate-spin">⏳</span> Sending...</>
                        ) : (
                            'Reset Password'
                        )}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;

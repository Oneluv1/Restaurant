import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import { validateEmail, validatePassword } from '../utils/validators';
import { motion } from 'framer-motion';
import Notification from '../components/Notification';
import { Camera } from 'lucide-react';

const Signup = () => {
    const { signup } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        profileImage: ''
    });
    const [errors, setErrors] = useState({});
    const [notification, setNotification] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when typing
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.match('image.*')) {
                setErrors({ ...errors, profileImage: 'Please select an image file (jpg, png)' });
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
                setFormData({ ...formData, profileImage: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!formData.fullName) newErrors.fullName = "Full name is required";
        if (!validateEmail(formData.email)) newErrors.email = "Invalid email address";

        const passVal = validatePassword(formData.password);
        if (!passVal.isValid) newErrors.password = passVal.errors[0];

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            signup(formData);
            setNotification({ message: "Account created! A confirmation email has been sent.", type: 'success' });
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setErrors({ server: err.message });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            {notification && (
                <Notification
                    message={notification.message}
                    type={notification.type}
                    onClose={() => setNotification(null)}
                />
            )}

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10"
            >
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-black text-primary italic">FoodRite</h2>
                    <h3 className="mt-2 text-xl font-bold text-gray-800">Create your account</h3>
                    <p className="mt-1 text-gray-500">Join the family of food lovers</p>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    {errors.server && <div className="p-3 bg-red-50 text-red-500 rounded-lg text-sm font-medium">{errors.server}</div>}

                    <div className="flex flex-col items-center mb-6">
                        <div className="relative group">
                            <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <Camera className="text-gray-400" size={32} />
                                )}
                            </div>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <div className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-lg group-hover:scale-110 transition-transform pointer-events-none">
                                <Camera size={14} />
                            </div>
                        </div>
                        <p className="text-xs text-gray-400 mt-2">Optional Profile Picture</p>
                        {errors.profileImage && <p className="text-red-500 text-xs mt-1">{errors.profileImage}</p>}
                    </div>

                    <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} error={errors.fullName} placeholder="Chidi Adebayo" />
                    <InputField label="Email Address" name="email" value={formData.email} onChange={handleChange} error={errors.email} placeholder="chidi@example.com" />
                    <InputField label="Password" type="password" name="password" value={formData.password} onChange={handleChange} error={errors.password} placeholder="••••••••" />
                    <InputField label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} error={errors.confirmPassword} placeholder="••••••••" />

                    <button
                        type="submit"
                        className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-light transition-all transform hover:scale-[1.02] shadow-lg mt-4"
                    >
                        Sign Up
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link to="/login" className="font-bold text-primary hover:text-primary-light">Login here</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Signup;

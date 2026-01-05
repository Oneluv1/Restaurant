import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';
import { Camera, Save, LogOut, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
    const { user, updateProfile, logout } = useAuth();
    const [formData, setFormData] = useState({
        fullName: user?.fullName || '',
        email: user?.email || '',
        profileImage: user?.profileImage || ''
    });
    const [imagePreview, setImagePreview] = useState(user?.profileImage || null);
    const [isSaving, setIsSaving] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
                setFormData({ ...formData, profileImage: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = (e) => {
        e.preventDefault();
        setIsSaving(true);
        setTimeout(() => {
            updateProfile(formData);
            setIsSaving(false);
            alert("Profile updated successfully!");
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-3xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden"
                >
                    <div className="bg-primary h-32 relative">
                        <div className="absolute -bottom-16 left-8">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-100 flex items-center justify-center overflow-hidden">
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                                    ) : (
                                        <UserIcon size={48} className="text-gray-400" />
                                    )}
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                                <div className="absolute inset-0 bg-black/40 items-center justify-center hidden group-hover:flex transition-all">
                                    <Camera className="text-white" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-20 px-8 pb-12">
                        <div className="flex justify-between items-start mb-8">
                            <div>
                                <h1 className="text-3xl font-black text-gray-800">{user?.fullName}</h1>
                                <p className="text-gray-500 uppercase tracking-widest text-sm font-bold">{user?.role}</p>
                            </div>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 text-red-500 font-bold hover:bg-red-50 px-4 py-2 rounded-xl transition-colors"
                            >
                                <LogOut size={18} /> Logout
                            </button>
                        </div>

                        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <InputField
                                label="Full Name"
                                value={formData.fullName}
                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            />
                            <InputField
                                label="Email Address"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                disabled
                            />

                            <div className="md:col-span-2 mt-4">
                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="bg-primary text-white font-bold px-8 py-4 rounded-xl flex items-center gap-2 hover:bg-primary-light transition-all disabled:opacity-50"
                                >
                                    {isSaving ? "Saving..." : <><Save size={18} /> Save Changes</>}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;

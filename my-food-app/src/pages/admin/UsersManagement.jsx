import React, { useEffect, useState } from 'react';
import { getStorage } from '../../utils/storage';
import { User, Shield, Mail, Calendar } from 'lucide-react';
import { formatDate } from '../../utils/helpers';

const UsersManagement = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const allUsers = getStorage('users') || [];
        setUsers(allUsers);
    }, []);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-black text-primary mb-8">User Management</h1>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100">
                    <h2 className="text-xl font-bold">Registered Customers ({users.length})</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100 text-gray-400 text-xs uppercase font-bold tracking-widest">
                            <tr>
                                <th className="px-8 py-4">Customer</th>
                                <th className="px-8 py-4">Role</th>
                                <th className="px-8 py-4">Contact</th>
                                <th className="px-8 py-4">Registered</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {users.map(user => (
                                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-8 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                                                {user.profileImage ? (
                                                    <img src={user.profileImage} alt={user.fullName} className="w-full h-full object-cover" />
                                                ) : (
                                                    <User className="text-primary" size={20} />
                                                )}
                                            </div>
                                            <span className="font-bold text-gray-800">{user.fullName}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1 w-fit ${user.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-gray-50 text-gray-600 border-gray-100'}`}>
                                            {user.role === 'admin' ? <Shield size={12} /> : null}
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-8 py-4">
                                        <div className="flex items-center gap-2 text-gray-600 text-sm">
                                            <Mail size={14} className="text-gray-400" />
                                            {user.email}
                                        </div>
                                    </td>
                                    <td className="px-8 py-4 text-sm text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={14} className="text-gray-400" />
                                            {formatDate(user.createdAt || Date.now())}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {users.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center py-20 text-gray-400 font-medium">No users registered yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UsersManagement;

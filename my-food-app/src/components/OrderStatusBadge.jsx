import React from 'react';

const OrderStatusBadge = ({ status }) => {
    const styles = {
        'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
        'Approved': 'bg-green-100 text-green-800 border-green-200',
        'Cancelled': 'bg-red-100 text-red-800 border-red-200'
    };

    const icons = {
        'Pending': '🟡',
        'Approved': '🟢',
        'Cancelled': '🔴'
    };

    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${styles[status] || styles['Pending']} flex items-center gap-1 w-fit`}>
            <span>{icons[status] || '🟡'}</span>
            {status}
        </span>
    );
};

export default OrderStatusBadge;

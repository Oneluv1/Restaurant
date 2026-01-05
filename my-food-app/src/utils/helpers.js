export const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        minimumFractionDigits: 0
    }).format(price).replace('NGN', '₦');
};

export const generateId = () => {
    return Math.random().toString(36).substr(2, 9).toUpperCase();
};

export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-NG', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

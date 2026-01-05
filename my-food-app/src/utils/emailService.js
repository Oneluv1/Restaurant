export const sendEmail = (type, details) => {
    const messages = {
        signup: `📧 Welcome to FoodRite, ${details.name}! Your account has been created successfully.`,
        orderPlaced: `📧 Order Placed! Your order #${details.orderId} is being processed. Total: ₦${details.totalAmount}`,
        orderApproved: `📧 Good news! Your order #${details.orderId} has been approved and is on the way!`,
        orderCancelled: `📧 We're sorry, your order #${details.orderId} has been cancelled.`,
        paymentSuccess: `📧 Payment Confirmed! We've received your payment of ₦${details.amount}.`
    };

    const message = messages[type] || "📧 Notification from FoodRite.";

    console.log("%c EMAIL SERVICE SIMULATION ", "background: #1E5128; color: #fff; padding: 2px 5px; border-radius: 3px;", message);

    // In a real app, this would use an API like SendGrid or EmailJS
    return true;
};

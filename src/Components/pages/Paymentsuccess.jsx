import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './payment.css';

const PaymentSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { transactionId, amount, items, paymentMethod, timestamp } = location.state || {};

    if (!transactionId) {
        return (
            <div className="payment-container">
                <div className="payment-success">
                    <div className="success-icon error">⚠️</div>
                    <h2>Invalid Transaction</h2>
                    <p>Please check your payment history or contact support.</p>
                    <div className="success-actions">
                        <button onClick={() => navigate('/')} className="back-to-home-btn">
                            📚 Back to Courses
                        </button>
                        <button onClick={() => navigate('/contact')} className="print-receipt-btn">
                            📞 Contact Support
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-GB', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="payment-container">
            <div className="payment-success">
                <div className="success-icon">✅</div>
                <h2>Payment Successful!</h2>
                <p className="success-message">Thank you for your purchase! Your courses are now available.</p>
                
                <div className="transaction-details">
                    <h3>Transaction Details</h3>
                    <p>
                        <strong>Transaction ID:</strong> 
                        <span>{transactionId}</span>
                    </p>
                    <p>
                        <strong>Amount Paid:</strong> 
                        <span>£{amount?.toFixed(2)}</span>
                    </p>
                    <p>
                        <strong>Payment Method:</strong> 
                        <span>{paymentMethod || 'Credit Card'}</span>
                    </p>
                    <p>
                        <strong>Date & Time:</strong> 
                        <span>{formatDate(timestamp || new Date())}</span>
                    </p>
                    <p>
                        <strong>Status:</strong> 
                        <span className="status-completed">Completed</span>
                    </p>
                </div>

                <div className="purchased-items">
                    <h3>Purchased Courses</h3>
                    {items?.map(item => (
                        <div key={item.id} className="purchased-item">
                            <span>{item.title} (Qty: {item.qty})</span>
                            <span>£{(item.price * item.qty).toFixed(2)}</span>
                        </div>
                    ))}
                    <div className="purchased-total">
                        <strong>Total Amount:</strong>
                        <strong>£{amount?.toFixed(2)}</strong>
                    </div>
                </div>

                <div className="success-actions">
                    <button onClick={() => navigate('/')} className="back-to-home-btn">
                        📚 Back to Courses
                    </button>
                    <button onClick={() => navigate('/my-courses')} className="print-receipt-btn">
                        🎓 View My Courses
                    </button>
                    <button onClick={() => window.print()} className="print-receipt-btn">
                        🖨️ Print Receipt
                    </button>
                </div>

                <div className="support-info">
                    <p>Need help? <a href="/contact">Contact our support team</a></p>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;
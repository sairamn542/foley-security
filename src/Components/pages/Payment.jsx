import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './payment.css';

const Payment = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cartItems = useSelector(store => store.cart.item);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [cardDetails, setCardDetails] = useState({
        number: '',
        name: '',
        expiry: '',
        cvv: ''
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [showPayPalDemo, setShowPayPalDemo] = useState(false);

    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    const handleCardInputChange = (e) => {
        const { name, value } = e.target;
        
        // Format card number with spaces
        if (name === 'number') {
            const formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
            setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
        } 
        // Format expiry date
        else if (name === 'expiry') {
            const formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
            setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
        }
        else {
            setCardDetails(prev => ({ ...prev, [name]: value }));
        }
    };

    const simulatePayment = async (method) => {
        setIsProcessing(true);
        
        // Show processing for 2 seconds to simulate real payment
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Always succeed for demo
        const mockResponse = {
            id: `${method}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
            status: 'COMPLETED',
            create_time: new Date().toISOString(),
            payer: {
                email_address: 'demo@example.com',
                name: {
                    given_name: 'Demo',
                    surname: 'User'
                }
            }
        };
        
        handlePaymentSuccess(mockResponse, method);
    };

    const handlePaymentSuccess = (paymentData, method) => {
        console.log('Demo payment successful:', paymentData);
        
        // Clear cart
        localStorage.removeItem('carts');
        
        // Navigate to success page
        navigate('/payment-success', { 
            state: { 
                transactionId: paymentData.id,
                payerEmail: paymentData.payer?.email_address || 'demo@example.com',
                payerName: paymentData.payer?.name ? 
                    `${paymentData.payer.name.given_name} ${paymentData.payer.name.surname}` : 'Demo User',
                amount: totalPrice,
                items: cartItems,
                paymentMethod: method === 'paypal' ? 'PayPal' : 'Credit Card',
                timestamp: paymentData.create_time,
                status: 'COMPLETED'
            } 
        });
    };

    const handleCardPayment = () => {
        if (!validateCardDetails()) {
            return;
        }
        simulatePayment('card');
    };

    const handlePayPalPayment = () => {
        // Show PayPal demo modal
        setShowPayPalDemo(true);
    };

    const confirmPayPalPayment = () => {
        setShowPayPalDemo(false);
        simulatePayment('paypal');
    };

    const cancelPayPalPayment = () => {
        setShowPayPalDemo(false);
        setIsProcessing(false);
    };

    const handlePaymentSubmit = (e) => {
        e.preventDefault();
        
        if (paymentMethod === 'card') {
            handleCardPayment();
        } else if (paymentMethod === 'paypal') {
            handlePayPalPayment();
        }
    };

    const validateCardDetails = () => {
        const { number, name, expiry, cvv } = cardDetails;
        
        if (!number || number.replace(/\s/g, '').length !== 16) {
            alert('Please enter a valid 16-digit card number');
            return false;
        }
        
        if (!name.trim()) {
            alert('Please enter cardholder name');
            return false;
        }
        
        if (!expiry || !/^\d{2}\/\d{2}$/.test(expiry)) {
            alert('Please enter valid expiry date (MM/YY)');
            return false;
        }
        
        if (!cvv || cvv.length !== 3) {
            alert('Please enter valid CVV');
            return false;
        }
        
        return true;
    };

    const fillTestCardDetails = () => {
        setCardDetails({
            number: '4111 1111 1111 1111',
            name: 'Test User',
            expiry: '12/25',
            cvv: '123'
        });
    };

    if (cartItems.length === 0) {
        return (
            <div className="payment-container">
                <div className="empty-cart-message">
                    <h2>Your cart is empty</h2>
                    <p>Please add some courses before proceeding to payment.</p>
                    <button onClick={() => navigate('/')} className="back-to-shop-btn">
                        Back to Courses
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="payment-container">
            {/* PayPal Demo Modal */}
            {showPayPalDemo && (
                <div className="demo-modal-overlay">
                    <div className="demo-modal">
                        <div className="demo-modal-header">
                            <h3>💰 PayPal Demo</h3>
                            <button onClick={cancelPayPalPayment} className="close-btn">×</button>
                        </div>
                        <div className="demo-modal-content">
                            <div className="paypal-demo-screen">
                                <div className="paypal-logo">PayPal</div>
                                <div className="demo-amount">
                                    <h4>Pay £{totalPrice.toFixed(2)} to EduTech Courses</h4>
                                </div>
                                <div className="demo-payment-options">
                                    <h5>Choose payment method:</h5>
                                    <div className="demo-options">
                                        <button className="demo-option active">
                                            💳 PayPal Balance
                                        </button>
                                        <button className="demo-option">
                                            📱 Google Pay
                                        </button>
                                        <button className="demo-option">
                                            🏦 Debit Card
                                        </button>
                                        <button className="demo-option">
                                            💰 Bank Account
                                        </button>
                                        <button className="demo-option">
                                            💸 Pay in 4
                                        </button>
                                    </div>
                                </div>
                                <div className="demo-actions">
                                    <button onClick={cancelPayPalPayment} className="demo-cancel-btn">
                                        Cancel
                                    </button>
                                    <button onClick={confirmPayPalPayment} className="demo-pay-btn">
                                        Pay Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="payment-header">
                <h1>Checkout</h1>
                <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
            </div>

            <div className="payment-content">
                <div className="order-summary">
                    <h3>Order Summary</h3>
                    {cartItems.map(item => (
                        <div key={item.id} className="order-item">
                            <img src={item.img} alt={item.title} className="order-item-img" />
                            <div className="order-item-details">
                                <h4>{item.title}</h4>
                                <p>Quantity: {item.qty}</p>
                                <p>£{(item.price * item.qty).toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                    <div className="order-total">
                        <h3>Total: £{totalPrice.toFixed(2)}</h3>
                    </div>
                    
                    <div className="demo-banner">
                        <strong>🎯 DEMO MODE</strong> - All payments will succeed automatically
                    </div>
                </div>

                <div className="payment-form-container">
                    <form onSubmit={handlePaymentSubmit} className="payment-form">
                        <h3>Payment Method</h3>
                        
                        <div className="payment-methods">
                            <label className="payment-method">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="card"
                                    checked={paymentMethod === 'card'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                💳 Credit/Debit Card
                            </label>
                            
                            <label className="payment-method">
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value="paypal"
                                    checked={paymentMethod === 'paypal'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                🔵 PayPal
                            </label>
                        </div>

                        {paymentMethod === 'card' && (
                            <div className="card-details">
                                <div className="test-card-info">
                                    <button 
                                        type="button" 
                                        className="fill-test-data-btn"
                                        onClick={fillTestCardDetails}
                                    >
                                        🚀 Fill Test Card Details
                                    </button>
                                    <small>Test Card: 4111 1111 1111 1111 | Exp: 12/25 | CVV: 123</small>
                                </div>
                                
                                <div className="form-group">
                                    <label>Card Number</label>
                                    <input
                                        type="text"
                                        name="number"
                                        value={cardDetails.number}
                                        onChange={handleCardInputChange}
                                        placeholder="1234 5678 9012 3456"
                                        maxLength="19"
                                    />
                                </div>
                                
                                <div className="form-group">
                                    <label>Cardholder Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={cardDetails.name}
                                        onChange={handleCardInputChange}
                                        placeholder="John Doe"
                                    />
                                </div>
                                
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Expiry Date</label>
                                        <input
                                            type="text"
                                            name="expiry"
                                            value={cardDetails.expiry}
                                            onChange={handleCardInputChange}
                                            placeholder="MM/YY"
                                            maxLength="5"
                                        />
                                    </div>
                                    
                                    <div className="form-group">
                                        <label>CVV</label>
                                        <input
                                            type="text"
                                            name="cvv"
                                            value={cardDetails.cvv}
                                            onChange={handleCardInputChange}
                                            placeholder="123"
                                            maxLength="3"
                                        />
                                    </div>
                                </div>

                                <button 
                                    type="submit" 
                                    className="pay-now-btn success-demo"
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? (
                                        <>
                                            <div className="spinner"></div>
                                            Processing...
                                        </>
                                    ) : (
                                        `💳 Pay £${totalPrice.toFixed(2)}`
                                    )}
                                </button>
                            </div>
                        )}

                        {paymentMethod === 'paypal' && (
                            <div className="paypal-section">
                                <div className="paypal-info">
                                    <div className="paypal-features">
                                        <h4>🔵 PayPal Payment Options:</h4>
                                        <div className="payment-options-grid">
                                            <div className="payment-option">
                                                <span>💳</span>
                                                <span>Credit/Debit Cards</span>
                                            </div>
                                            <div className="payment-option">
                                                <span>📱</span>
                                                <span>Google Pay</span>
                                            </div>
                                            <div className="payment-option">
                                                <span>📲</span>
                                                <span>Phone Pay</span>
                                            </div>
                                            <div className="payment-option">
                                                <span>🏦</span>
                                                <span>Bank Transfer</span>
                                            </div>
                                            <div className="payment-option">
                                                <span>💰</span>
                                                <span>PayPal Balance</span>
                                            </div>
                                            <div className="payment-option">
                                                <span>💸</span>
                                                <span>Pay Later</span>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="demo-info">Click "Pay with PayPal" to see the demo payment flow</p>
                                </div>

                                <button 
                                    type="submit" 
                                    className="paypal-demo-btn"
                                    disabled={isProcessing}
                                >
                                    {isProcessing ? (
                                        <>
                                            <div className="spinner"></div>
                                            Redirecting to PayPal...
                                        </>
                                    ) : (
                                        <>
                                            <span className="paypal-logo-small">PayPal</span>
                                            Pay £{totalPrice.toFixed(2)}
                                        </>
                                    )}
                                </button>
                            </div>
                        )}

                        <div className="demo-notice">
                            <div className="demo-notice-icon">💡</div>
                            <div className="demo-notice-content">
                                <strong>Demo Mode Active</strong>
                                <p>This is a simulation. No real payments will be processed. All payments will automatically succeed.</p>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Payment;
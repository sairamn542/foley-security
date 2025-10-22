import React from "react";
import { useSelector, useDispatch } from "react-redux";
import "./cartsidebar.css";
import { decrementQty, incrementQty, removeItem } from "../../redux/cartSlice";
import { useNavigate } from "react-router-dom";

const CartSidebar = ({ isOpen, onClose }) => {
    const cartItems = useSelector(store => store.cart.item);
    const dispatch = useDispatch();
    let navigate = useNavigate()
    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    function handlePurchase() {
        onClose()
        navigate("/payment")
    }
    return (
        <>
            <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
                <div className="cart-header">
                    <h3>Your Cart ({cartItems.length} items)</h3>
                    <span className="close-btn" onClick={onClose}>×</span>
                </div>

                <div className="cart-body">
                    {cartItems.length === 0 ? (
                        <p className="empty-cart">Your cart is empty</p>
                    ) : (
                        cartItems.map(item => (
                            <div className="cart-item" key={item.id}>
                                <img src={item.img} alt={item.title} className="cart-img" />

                                <div className="cart-info">
                                    <h4 className="item-title">{item.title}</h4>
                                    <p className="price">£{item.price}</p>

                                </div>

                                <div className="cart-controls">
                                    <div className="qty-controls">
                                        <button onClick={() => dispatch(decrementQty(item.id))}>-</button>
                                        <span className="qty-display">{item.qty}</span>
                                        <button onClick={() => dispatch(incrementQty(item.id))}>+</button>
                                    </div>
                                    <span className="total">£{(item.price * item.qty).toFixed(2)}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <h4>Total: £{totalPrice.toFixed(2)}</h4>
                        <button className="purchase-btn" onClick={handlePurchase}>Purchase</button>
                    </div>
                )}
            </div>

            {isOpen && <div className="overlay" onClick={onClose}></div>}
        </>
    );
};

export default CartSidebar;
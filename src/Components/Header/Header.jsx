import React, { useEffect, useState } from 'react';
import './header.css';
import { Link, useNavigate } from 'react-router-dom';
import { IoCartOutline } from 'react-icons/io5';
import { FaBars, FaRegHeart } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';
import { MdOutlineShoppingBag, MdPersonOutline } from 'react-icons/md';
import { useSelector } from 'react-redux';
import CartSidebar from '../pages/CartSidebar';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    let navigate = useNavigate();
    const course = useSelector((store)=>store.cart.item)
    function handleNavigation() {
        setMenuOpen(false)
        window.scrollTo({top : 0, behavior : "smooth"})
    }
    function scrollToTop() {
        window.scrollTo({top : 0, behavior : "smooth"})
    }
    return (
        <>
            <header className="header">
                <div className="left-section">
                    <FaBars className="bars" onClick={() => setMenuOpen(true)} />
                    <img src={require("../Assets/logomain.png")} className='header-img' onClick={()=>navigate("/")} />
                </div>

                <nav className="nav-links">
                    <Link to="/" onClick={scrollToTop}>Home</Link>
                    <Link to="/aboutus" onClick={scrollToTop}>About Us</Link>
                    <Link to="/courses" onClick={scrollToTop}>Our Courses</Link>
                    <Link to="/services" onClick={scrollToTop}>Services</Link>
                    <Link to="/contact" onClick={scrollToTop}>Contact Us</Link>

                </nav>
                <div className='header-cart'>
                    <div className='cart-logo'>
                        <MdOutlineShoppingBag className='cart-logo' onClick={() => setCartOpen(true)} /> <span className='count'>{course.length}</span>
                    </div>
                    <button className="logo-btn2" onClick={() => navigate("/register")}>Login</button>
                </div>

            </header>

            <div className={`sidebar ${menuOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <IoClose className="close-icon" onClick={() => setMenuOpen(false)} />
                </div>

                <div className="sidebar-links">
                    <Link to="/" onClick={handleNavigation}>Home</Link>
                    <Link to="/aboutus" onClick={handleNavigation}handleNavigation>About Us</Link>
                    <Link to="/courses" onClick={handleNavigation}>Our Courses</Link>
                    <Link to="/services" onClick={handleNavigation}>Services</Link>
                    <Link to="/contact" onClick={handleNavigation}>Contact</Link>

                </div>
            </div>
            <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
        </>
    );
};

export default Header;

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Footer.css';
import Logo from './Logo';

const Footer = () => {
    return (
        <motion.footer
            className="footer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
        >
            <div className="container footer-container">
                <div className="footer-logo-wrapper">
                    <Logo />
                </div>

                <div className="footer-links">
                    <Link to="/about">About</Link>
                    <Link to="#">Resources</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/contact">Contact</Link>
                </div>

                <div className="footer-cta">

                </div>
            </div>
        </motion.footer>
    );
};

export default Footer;

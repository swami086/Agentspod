import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        },
    };

    return (
        <section className="hero">
            <motion.div
                className="container hero-container"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1 className="hero-title" variants={itemVariants}>
                    Unleash Enterprise AI Agentic <br />
                    Workflows & <motion.span
                        className="highlight"
                        initial={{ backgroundSize: "0% 100%" }}
                        whileInView={{ backgroundSize: "100% 100%" }}
                        transition={{ delay: 1, duration: 0.8 }}
                        style={{
                            backgroundImage: "linear-gradient(120deg, transparent 0%, transparent 100%)", // Fallback/Basis
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "0 88%",
                            // We'll stick to simple text color for now as per design, but the motion makes it pop
                        }}
                    >Forward Deployment Engineering.</motion.span>
                </motion.h1>

                <motion.p className="hero-subtitle" variants={itemVariants}>
                    Forward Deployment Engineering for rapid prototyping and Agentic AI adoption.
                    We help enterprise teams rapidly prototype, iterate and go into production in a matter of weeks.
                </motion.p>

                <motion.div variants={itemVariants} style={{ display: 'flex', gap: '16px', justifyContent: 'center', alignItems: 'center', marginBottom: '40px' }}>
                    <Link
                        to="/solutions"
                        className="btn btn-primary"
                        style={{
                            height: '48px',
                            padding: '0 24px',
                            fontSize: '15px',
                            margin: 0,
                            border: '1px solid transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textDecoration: 'none'
                        }}
                    >
                        Discover Solutions
                    </Link>
                    <Link
                        to="/fde"
                        className="btn btn-secondary"
                    >
                        What is Forward Deployment Engineering ?
                    </Link>
                </motion.div>

                <motion.div
                    className="hero-logos-carousel"
                    variants={itemVariants}
                >
                    <div className="logos-slide">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Red_Hat_logo.svg/2560px-Red_Hat_logo.svg.png" alt="Red Hat" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Google_Cloud_logo.svg/2560px-Google_Cloud_logo.svg.png" alt="Google Cloud" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png" alt="AWS" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Microsoft_Azure.svg/2560px-Microsoft_Azure.svg.png" alt="Azure" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/NVIDIA_logo.svg/2560px-NVIDIA_logo.svg.png" alt="NVIDIA" height="30" className="logo-img" />
                        {/* Duplicate for seamless loop */}
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Red_Hat_logo.svg/2560px-Red_Hat_logo.svg.png" alt="Red Hat" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Google_Cloud_logo.svg/2560px-Google_Cloud_logo.svg.png" alt="Google Cloud" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png" alt="AWS" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Microsoft_Azure.svg/2560px-Microsoft_Azure.svg.png" alt="Azure" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/NVIDIA_logo.svg/2560px-NVIDIA_logo.svg.png" alt="NVIDIA" height="30" className="logo-img" />
                    </div>
                    <div className="logos-slide">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Red_Hat_logo.svg/2560px-Red_Hat_logo.svg.png" alt="Red Hat" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Google_Cloud_logo.svg/2560px-Google_Cloud_logo.svg.png" alt="Google Cloud" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png" alt="AWS" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Microsoft_Azure.svg/2560px-Microsoft_Azure.svg.png" alt="Azure" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/NVIDIA_logo.svg/2560px-NVIDIA_logo.svg.png" alt="NVIDIA" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Red_Hat_logo.svg/2560px-Red_Hat_logo.svg.png" alt="Red Hat" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Google_Cloud_logo.svg/2560px-Google_Cloud_logo.svg.png" alt="Google Cloud" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png" alt="AWS" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Microsoft_Azure.svg/2560px-Microsoft_Azure.svg.png" alt="Azure" height="30" className="logo-img" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/NVIDIA_logo.svg/2560px-NVIDIA_logo.svg.png" alt="NVIDIA" height="30" className="logo-img" />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;

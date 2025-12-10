import React from 'react';
import { motion } from 'framer-motion';

const Logo = () => {
    const pathVariants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
                duration: 1.5,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse",
                repeatDelay: 5
            }
        }
    };

    return (
        <div className="logo-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative', width: '32px', height: '32px' }}>
                {/* Glow Background - using CSS animation instead of Framer Motion */}
                <div
                    className="logo-glow"
                    style={{
                        position: 'absolute',
                        inset: '-5px',
                        background: 'radial-gradient(circle, rgba(255, 234, 0, 0.4) 0%, rgba(0,0,0,0) 70%)',
                        borderRadius: '50%',
                        zIndex: 0
                    }}
                />

                <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'relative', zIndex: 1 }}>
                    <defs>
                        <linearGradient id="logoGradient" x1="0" y1="40" x2="40" y2="0">
                            <stop offset="0%" stopColor="#FFD700" />
                            <stop offset="100%" stopColor="#FFF9C4" />
                        </linearGradient>
                        <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Left Leg of A */}
                    <motion.path
                        d="M 10 35 L 20 5"
                        stroke="url(#logoGradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        filter="url(#neon-glow)"
                        variants={pathVariants}
                        initial="hidden"
                        animate="visible"
                    />

                    {/* Right Leg of A */}
                    <motion.path
                        d="M 30 35 L 20 5"
                        stroke="url(#logoGradient)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        filter="url(#neon-glow)"
                        variants={pathVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 0.2, duration: 1.5, repeat: Infinity, repeatType: "reverse", repeatDelay: 5 }}
                    />

                    {/* Crossbar with circuit node */}
                    <motion.path
                        d="M 14 24 L 26 24"
                        stroke="#FFEA00"
                        strokeWidth="3"
                        strokeLinecap="round"
                        filter="url(#neon-glow)"
                        variants={pathVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 0.5, duration: 1.5, repeat: Infinity, repeatType: "reverse", repeatDelay: 5 }}
                    />

                    {/* Futuristic Tech Dot - using CSS animation */}
                    <circle
                        className="logo-dot"
                        cx="20" cy="16" r="2"
                        fill="#FFF"
                    />
                </svg>
            </div>

            <span style={{
                fontWeight: '700',
                fontSize: '20px',
                letterSpacing: '-0.5px',
                background: 'linear-gradient(90deg, #FFFFFF, #AAAAAA)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Agentspod<span style={{ color: '#FFEA00', WebkitTextFillColor: '#FFEA00' }}>.ai</span>
            </span>

            <style>{`
                @keyframes logoGlow {
                    0%, 100% { opacity: 0.3; transform: scale(1); }
                    50% { opacity: 0.6; transform: scale(1.2); }
                }
                
                @keyframes logoDot {
                    0%, 100% { opacity: 0; }
                    50% { opacity: 1; }
                }
                
                .logo-glow {
                    animation: logoGlow 3s ease-in-out infinite;
                }
                
                .logo-dot {
                    animation: logoDot 2s ease-in-out infinite;
                    animation-delay: 1s;
                }
            `}</style>
        </div>
    );
};

export default Logo;

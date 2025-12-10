import React from 'react';
import { motion } from 'framer-motion';
import './Ecosystem.css';
import Logo from './Logo';

const Ecosystem = () => {
    const lineVariants = {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
            pathLength: 1,
            opacity: 0.8,
            transition: {
                duration: 1.5,
                ease: "easeInOut"
            }
        }
    };

    const nodeVariants = {
        hidden: { scale: 0, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 200,
                damping: 20,
                delay: 0.5
            }
        }
    };

    return (
        <section className="section ecosystem">
            <div className="container">
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    An Ecosystem Built for Velocity
                </motion.h2>

                <div className="ecosystem-diagram">
                    {/* SVG Connector Layer */}
                    <div className="connectors-layer">
                        <svg width="100%" height="100%" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet">
                            <motion.g
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                {/* Left Side Connectors */}
                                <motion.path variants={lineVariants} d="M400 200 L300 200 L300 100 L200 100" className="connector-line" />
                                <motion.path variants={lineVariants} d="M400 200 L300 200 L200 200" className="connector-line" />
                                <motion.path variants={lineVariants} d="M400 200 L300 200 L300 300 L200 300" className="connector-line" />

                                {/* Right Side Connectors */}
                                <motion.path variants={lineVariants} d="M400 200 L500 200 L500 100 L600 100" className="connector-line" />
                                <motion.path variants={lineVariants} d="M400 200 L500 200 L600 200" className="connector-line" />
                                <motion.path variants={lineVariants} d="M400 200 L500 200 L500 300 L600 300" className="connector-line" />

                                {/* Dots at junctions - Animate them popping in */}
                                {/* We can just bake them into the path or animate circles separately. Let's animate circles. */}
                                {[
                                    { cx: 200, cy: 100 }, { cx: 200, cy: 200 }, { cx: 200, cy: 300 },
                                    { cx: 600, cy: 100 }, { cx: 600, cy: 200 }, { cx: 600, cy: 300 }
                                ].map((dot, i) => (
                                    <motion.circle
                                        key={i}
                                        cx={dot.cx} cy={dot.cy} r="4" fill="#FFEA00"
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        transition={{ delay: 1.5 + (i * 0.1) }}
                                        viewport={{ once: true }}
                                    />
                                ))}
                            </motion.g>
                        </svg>
                    </div>

                    {/* Center */}
                    <div className="hub-center">
                        <motion.div
                            className="hub-logo-box"
                            initial={{ scale: 0, rotate: -180 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", duration: 1.5 }}
                            viewport={{ once: true }}
                        >
                            <Logo width={24} height={24} />
                        </motion.div>
                    </div>

                    {/* Nodes wrapper to handle timing */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 1.2 } } }}
                        style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, pointerEvents: 'none' }}
                    >
                        {/* Left Nodes */}
                        <motion.div variants={nodeVariants} className="partner-node p-redhat" style={{ pointerEvents: 'auto' }}>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Red_Hat_logo.svg/2560px-Red_Hat_logo.svg.png" alt="Red Hat" height="24" className="filter-white" />
                            <span>Red Hat</span>
                        </motion.div>
                        <motion.div variants={nodeVariants} className="partner-node p-gcp" style={{ pointerEvents: 'auto' }}>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Google_Cloud_logo.svg/2560px-Google_Cloud_logo.svg.png" alt="Google Cloud" height="24" className="filter-white" />
                            <span>Google Cloud</span>
                        </motion.div>
                        <motion.div variants={nodeVariants} className="partner-node p-aws" style={{ pointerEvents: 'auto' }}>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/2560px-Amazon_Web_Services_Logo.svg.png" alt="AWS" height="24" className="filter-white" />
                        </motion.div>

                        {/* Right Nodes */}
                        <motion.div variants={nodeVariants} className="partner-node p-icon-top-right" style={{ pointerEvents: 'auto' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M12 2L2 22H22L12 2Z" /></svg>
                        </motion.div>
                        <motion.div variants={nodeVariants} className="partner-node p-azure" style={{ pointerEvents: 'auto' }}>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Microsoft_Azure.svg/2560px-Microsoft_Azure.svg.png" alt="Azure" height="24" className="filter-white" />
                            <span>Microsoft Azure</span>
                        </motion.div>
                        <motion.div variants={nodeVariants} className="partner-node p-nvidia" style={{ pointerEvents: 'auto' }}>
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/NVIDIA_logo.svg/2560px-NVIDIA_logo.svg.png" alt="NVIDIA" height="24" className="filter-white" />
                            <span>NVIDIA</span>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Ecosystem;

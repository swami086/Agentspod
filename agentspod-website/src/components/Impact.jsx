import React from 'react';
import { motion } from 'framer-motion';
import FadeInUp from './FadeInUp';
import './Impact.css';

const Impact = () => {
    return (
        <section className="section impact">
            <div className="container">
                <FadeInUp>
                    <h2 className="section-title">Proven Impact in Your Domain</h2>
                </FadeInUp>

                <div className="impact-grid">
                    {[
                        {
                            tag: "Finance",
                            title: "Automated Risk & Compliance",
                            desc: "Finance automated investigation verification of own automated Risk & compliance."
                        },
                        {
                            tag: "Logistics",
                            title: "Intelligent Supply Chain",
                            desc: "Logistics intelligent supply chain model logistics and business to trainees, nouranes and rocketes."
                        },
                        {
                            tag: "Healthcare",
                            title: "Clinical Workflow Automation",
                            desc: "Healthcare clinical workflow process for smoother managing automation."
                        }
                    ].map((item, index) => (
                        <FadeInUp key={index} delay={index * 0.1}>
                            <motion.div
                                className="impact-card"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="impact-content">
                                    <span className="industry-tag">{item.tag}</span>
                                    <h3 className="impact-title">{item.title}</h3>
                                    <p className="impact-desc">
                                        {item.desc}
                                    </p>
                                </div>
                                <motion.button
                                    className="btn btn-primary btn-full"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    View Case Study
                                </motion.button>
                            </motion.div>
                        </FadeInUp>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Impact;

import React from 'react';
import FadeInUp from '../components/FadeInUp';
import StaggeredGrid, { itemVariants } from '../components/StaggeredGrid';
import { motion } from 'framer-motion';

const Industries = () => {
    return (
        <div className="page-container" style={{ paddingTop: '40px' }}>
            <div className="container">
                <FadeInUp>
                    <h1 className="section-title">Industries We Serve</h1>
                    <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px', color: '#ccc' }}>
                        We have proven expertise deploying AI solutions across highly regulated and complex sectors.
                    </p>
                </FadeInUp>

                <StaggeredGrid className="impact-grid">
                    <motion.div variants={itemVariants} whileHover={{ y: -10 }} className="impact-card" id="finance">
                        <span className="industry-tag">Finance</span>
                        <h3 className="impact-title">Risk & Compliance</h3>
                        <p className="impact-desc">Automated fraud detection, regulatory reporting, and risk assessment workflows.</p>
                    </motion.div>
                    <motion.div variants={itemVariants} whileHover={{ y: -10 }} className="impact-card" id="healthcare">
                        <span className="industry-tag">Healthcare</span>
                        <h3 className="impact-title">Clinical Automation</h3>
                        <p className="impact-desc">Streamlining patient intake, medical coding, and provider workflows while maintaining HIPAA compliance.</p>
                    </motion.div>
                    <motion.div variants={itemVariants} whileHover={{ y: -10 }} className="impact-card" id="logistics">
                        <span className="industry-tag">Logistics</span>
                        <h3 className="impact-title">Supply Chain Intelligence</h3>
                        <p className="impact-desc">Predictive inventory management, route optimization, and automated vendor communications.</p>
                    </motion.div>
                    <motion.div variants={itemVariants} whileHover={{ y: -10 }} className="impact-card">
                        <span className="industry-tag">Retail</span>
                        <h3 className="impact-title">Personalized Commerce</h3>
                        <p className="impact-desc">Hyper-personalized shopping experiences and intelligent customer support agents.</p>
                    </motion.div>
                </StaggeredGrid>
            </div>
        </div>
    );
};

export default Industries;

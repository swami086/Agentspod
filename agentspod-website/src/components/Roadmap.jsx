import React from 'react';
import FadeInUp from './FadeInUp';
import { motion } from 'framer-motion';
import './Roadmap.css';

const Roadmap = () => {
    return (
        <section className="section roadmap">
            <div className="container roadmap-container">
                <FadeInUp>
                    <h2 className="roadmap-title">Your AI Roadmap</h2>
                </FadeInUp>
                <FadeInUp delay={0.2}>
                    <p className="roadmap-desc">
                        Here is how we line up the case study, for your AI Roadmap.
                    </p>
                </FadeInUp>
                <FadeInUp delay={0.4}>
                    <motion.button
                        className="btn btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Speak with an Expert
                    </motion.button>
                </FadeInUp>
            </div>
        </section>
    );
};

export default Roadmap;

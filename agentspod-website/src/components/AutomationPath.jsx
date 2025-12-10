import React from 'react';
import { motion } from 'framer-motion';
import FadeInUp from './FadeInUp';
import './AutomationPath.css';

const AutomationPath = () => {
    return (
        <section className="section automation-path">
            <div className="container">
                <FadeInUp>
                    <h2 className="section-title">Your Automation Path</h2>
                </FadeInUp>

                <div className="cards-grid">
                    {[
                        {
                            title: "Agentic Workflow Automations",
                            desc: "End-to-end process automation for streamlining communication, process automation, and automatic commitments to cross-team AI solutions.",
                            highlight: true,
                            icon: (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                            )
                        },
                        {
                            title: "AI Engineering Pods",
                            desc: "Dedicated expert teams to build complex and custom AI solutions. AI technology workflows and proactive solutions can handle any normal teams.",
                            highlight: false,
                            icon: (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
                            )
                        },
                        {
                            title: "Custom Model Training & Deployment",
                            desc: "Foundational models to deployment models, merits connection laws and tunes AI processes, platforms, and resource explorations.",
                            highlight: false,
                            icon: (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                            )
                        },
                    ].map((card, index) => (
                        <FadeInUp key={index} delay={index * 0.1} className="h-full">
                            <motion.div
                                className={`card ${card.highlight ? 'highlight-card' : ''}`}
                                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                            >
                                <div className="card-icon">
                                    {card.icon}
                                </div>
                                <h3 className="card-title">{card.title}</h3>
                                <p className="card-desc">
                                    {card.desc}
                                </p>
                            </motion.div>
                        </FadeInUp>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AutomationPath;

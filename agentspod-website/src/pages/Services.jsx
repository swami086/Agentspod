import React from 'react';
import FadeInUp from '../components/FadeInUp';

import StaggeredGrid, { itemVariants } from '../components/StaggeredGrid';
import { motion } from 'framer-motion';

const Services = () => {
    return (
        <div className="page-container" style={{ paddingTop: '40px' }}>
            <div className="container">
                <FadeInUp>
                    <h1 className="section-title">Our Services</h1>
                    <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 60px', color: '#ccc' }}>
                        As Forward Deployment Engineers, we embed with your teams to deploy production-ready AI solutions tailored to your specific business needs. Our technology-specific approach ensures rapid deployment (2-4 weeks) with enterprise-grade security.
                    </p>
                </FadeInUp>

                {/* Detailed service content - leveraging existing styles with motion */}
                <StaggeredGrid>
                    <motion.div variants={itemVariants} className="card highlight-card" id="idp" whileHover={{ y: -10 }}>
                        <h3 className="card-title">Intelligent Document Processing</h3>
                        <p className="card-desc">Automated invoice, contract, and data extraction with 99% accuracy using LlamaParse and Computer Vision.</p>
                        <div className="card-tech">LlamaParse • OCR • Computer Vision</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card" id="rag" whileHover={{ y: -10 }}>
                        <h3 className="card-title">RAG Systems</h3>
                        <p className="card-desc">Enterprise knowledge bases and support automation with 40% faster retrieval using Vector DBs.</p>
                        <div className="card-tech">LangChain • Pinecone • LlamaIndex</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card" id="multi-agent" whileHover={{ y: -10 }}>
                        <h3 className="card-title">Multi-Agent AI Systems</h3>
                        <p className="card-desc">Role-based workflow automation and collaborative problem-solving for complex enterprise tasks.</p>
                        <div className="card-tech">CrewAI • AutoGen • LangGraph</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card" id="rpa" whileHover={{ y: -10 }}>
                        <h3 className="card-title">RPA with AI</h3>
                        <p className="card-desc">Intelligent automation combining traditional RPA with ML for data entry, scheduling, and validation.</p>
                        <div className="card-tech">UiPath • Blue Prism • ML Integration</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card" id="vision" whileHover={{ y: -10 }}>
                        <h3 className="card-title">Computer Vision</h3>
                        <p className="card-desc">Quality inspection, automated monitoring, and defect detection using GPT-4 Vision and custom models.</p>
                        <div className="card-tech">GPT-4 Vision • OpenCV • CNNs</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card highlight-card" id="workflows" whileHover={{ y: -10 }}>
                        <h3 className="card-title">Agentic Workflow Automation</h3>
                        <p className="card-desc">Self-improving, autonomous decision-making workflows with context-aware business logic.</p>
                        <div className="card-tech">LangGraph • Adaptive Logic • Self-Healing</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card" id="llms" whileHover={{ y: -10 }}>
                        <h3 className="card-title">NLP & Custom LLMs</h3>
                        <p className="card-desc">Sentiment analysis, email routing, and industry-specific LLM fine-tuning for your domain.</p>
                        <div className="card-tech">OpenAI • Anthropic • Fine-tuning</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card" id="pods" whileHover={{ y: -10 }}>
                        <h3 className="card-title">Production AI Deployment</h3>
                        <p className="card-desc">Scalable, secure AI deployment with 2-4 week cycles using Docker, K8s, and observability tools.</p>
                        <div className="card-tech">Docker • Kubernetes • LangSmith</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card" id="cognitive" whileHover={{ y: -10 }}>
                        <h3 className="card-title">Custom Cognitive Architectures</h3>
                        <p className="card-desc">Domain-specific AI integration with Salesforce, ERPs, and legacy systems for unique workflows.</p>
                        <div className="card-tech">API Integration • Legacy Modernization</div>
                    </motion.div>

                    <motion.div variants={itemVariants} className="card" id="analytics" whileHover={{ y: -10 }}>
                        <h3 className="card-title">AI-Powered Analytics</h3>
                        <p className="card-desc">Predictive analytics, pattern recognition, and data-driven decision support systems.</p>
                        <div className="card-tech">Databricks • Machine Learning • Predictive</div>
                    </motion.div>
                </StaggeredGrid>

            </div>
        </div>
    );
};

export default Services;

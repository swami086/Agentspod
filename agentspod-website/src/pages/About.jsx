import React from 'react';
import FadeInUp from '../components/FadeInUp';

const About = () => {
    return (
        <div className="page-container" style={{ paddingTop: '40px' }}>
            <div className="container">
                <FadeInUp>
                    <h1 className="section-title">About Agentspod</h1>
                </FadeInUp>

                <FadeInUp delay={0.2}>
                    <div style={{ maxWidth: '800px', margin: '0 auto', fontSize: '18px', lineHeight: '1.8', color: '#ccc' }}>
                        <p style={{ marginBottom: '20px' }}>
                            Agentspod is a forward-deployed engineering firm specializing in Enterprise AI agentic workflows. We don't just advise; we build, ship, and optimize.
                        </p>
                        <p style={{ marginBottom: '20px' }}>
                            Our mission is to help enterprises cross the chasm from AI prototypes to production-grade solutions that drive real business value.
                        </p>

                        <h3 style={{ color: '#fff', fontSize: '24px', margin: '40px 0 20px' }}>Why Us?</h3>
                        <ul style={{ listStyle: 'disc', paddingLeft: '20px' }}>
                            <li style={{ marginBottom: '10px' }}>Expert teams with deep domain knowledge.</li>
                            <li style={{ marginBottom: '10px' }}>Agnostic technology approach (AWS, GCP, Azure, RedHat).</li>
                            <li style={{ marginBottom: '10px' }}>Focus on velocity and outcomes, not just hours billed.</li>
                        </ul>
                    </div>
                </FadeInUp>
            </div>
        </div>
    );
};

export default About;

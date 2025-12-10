import React from 'react';
import FadeInUp from '../components/FadeInUp';
import { motion } from 'framer-motion';

const Community = () => {
    return (
        <div className="page-container" style={{ paddingTop: '40px' }}>
            {/* Hero Section */}
            <section style={{ textAlign: 'center', padding: '60px 20px 100px' }}>
                <FadeInUp>
                    <h1 className="section-title">Join the Elite 1% of AI Talent</h1>
                    <p style={{ maxWidth: '800px', margin: '0 auto 40px', fontSize: '18px', color: '#ccc', lineHeight: '1.6' }}>
                        Agentspod isn't just a workplace; it's a vetted community of world-class engineers, data scientists, and autonomous system architects.
                    </p>
                    <button className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '18px' }}>
                        Apply to Join
                    </button>
                </FadeInUp>
            </section>

            {/* Engagement Models */}
            <section className="container" style={{ marginBottom: '100px' }}>
                <FadeInUp>
                    <h2 className="section-title" style={{ fontSize: '32px', marginBottom: '60px' }}>Two Ways to Build the Future</h2>
                </FadeInUp>

                <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
                    <FadeInUp delay={0.1}>
                        <div className="card highlight-card" style={{ height: '100%', padding: '40px' }}>
                            <h3 className="card-title" style={{ fontSize: '28px', marginBottom: '20px' }}>The Core Team</h3>
                            <p className="card-desc" style={{ marginBottom: '30px', fontSize: '16px' }}>
                                For those who want to build the foundation. Join us full-time to lead comprehensive enterprise transformations and shape the direction of Agentspod.
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, color: 'rgba(0,0,0,0.8)', marginBottom: '30px' }}>
                                <li style={{ marginBottom: '12px', display: 'flex', gap: '10px' }}>✓ <span>Lead critical R&D initiatives</span></li>
                                <li style={{ marginBottom: '12px', display: 'flex', gap: '10px' }}>✓ <span>Equity + Competitive Salary</span></li>
                                <li style={{ marginBottom: '12px', display: 'flex', gap: '10px' }}>✓ <span>Deep mentorship & growth</span></li>
                            </ul>
                        </div>
                    </FadeInUp>

                    <FadeInUp delay={0.2}>
                        <div className="card" style={{ height: '100%', padding: '40px' }}>
                            <h3 className="card-title" style={{ fontSize: '28px', marginBottom: '20px' }}>The Gig Network</h3>
                            <p className="card-desc" style={{ marginBottom: '30px', fontSize: '16px' }}>
                                For the autonomous expert. Flexible, high-impact engagements with global unicorns and Fortune 500s. Work on your terms, on projects that matter.
                            </p>
                            <ul style={{ listStyle: 'none', padding: 0, color: '#ccc', marginBottom: '30px' }}>
                                <li style={{ marginBottom: '12px', display: 'flex', gap: '10px' }}>→ <span>Curated, high-value projects</span></li>
                                <li style={{ marginBottom: '12px', display: 'flex', gap: '10px' }}>→ <span>Global client exposure (US/EU)</span></li>
                                <li style={{ marginBottom: '12px', display: 'flex', gap: '10px' }}>→ <span>Peer-to-peer elite network</span></li>
                            </ul>
                        </div>
                    </FadeInUp>
                </div>
            </section>

            {/* Values Section */}
            <section style={{ background: '#111', padding: '100px 0' }}>
                <div className="container">
                    <FadeInUp>
                        <h2 className="section-title">Our DNA</h2>
                    </FadeInUp>

                    <div className="impact-grid">
                        {[
                            { title: "Outcome Obsession", desc: "We don't ship 'hours'. We ship results. If the AI doesn't drive value, we are not done." },
                            { title: "Intellectual Honesty", desc: "We debate ideas vigorously but back down when data proves us wrong. Truth over ego." },
                            { title: "Bias for Action", desc: "We build, test, and iterate. Theory is useful, but production code is the truth." },
                            { title: "Global Competency", desc: "Leveraging our innovation hubs in India to deliver world-class engineering velocity." }
                        ].map((value, i) => (
                            <FadeInUp key={i} delay={i * 0.1}>
                                <div className="impact-card" style={{ padding: '30px', height: '100%' }}>
                                    <h3 className="impact-title" style={{ fontSize: '22px' }}>{value.title}</h3>
                                    <p className="impact-desc">{value.desc}</p>
                                </div>
                            </FadeInUp>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ padding: '120px 20px', textAlign: 'center' }}>
                <FadeInUp>
                    <h2 style={{ fontSize: '36px', fontWeight: '600', marginBottom: '20px' }}>Ready to make an impact?</h2>
                    <p style={{ color: '#888', marginBottom: '40px' }}>Join 500+ engineers building the intelligent future.</p>
                    <button className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '18px' }}>
                        Join the Community
                    </button>
                </FadeInUp>
            </section>
        </div>
    );
};

export default Community;

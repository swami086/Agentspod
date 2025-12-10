import React from 'react';
import FadeInUp from '../components/FadeInUp';

const Contact = () => {
    return (
        <div className="page-container" style={{ paddingTop: '40px' }}>
            <div className="container">
                <FadeInUp>
                    <h1 className="section-title">Contact Us</h1>
                    <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 60px', color: '#ccc' }}>
                        Ready to accelerate your AI roadmap? Get in touch with our experts.
                    </p>
                </FadeInUp>

                <div style={{ maxWidth: '600px', margin: '0 auto', background: '#111', padding: '40px', borderRadius: '12px', border: '1px solid #333' }}>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', color: '#888' }}>Name</label>
                            <input type="text" style={{ width: '100%', padding: '12px', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} placeholder="Your Name" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', color: '#888' }}>Email</label>
                            <input type="email" style={{ width: '100%', padding: '12px', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: '4px' }} placeholder="work@email.com" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', color: '#888' }}>Message</label>
                            <textarea style={{ width: '100%', padding: '12px', background: '#000', border: '1px solid #333', color: '#fff', borderRadius: '4px', minHeight: '120px' }} placeholder="How can we help?"></textarea>
                        </div>
                        <button className="btn btn-primary" type="button">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;

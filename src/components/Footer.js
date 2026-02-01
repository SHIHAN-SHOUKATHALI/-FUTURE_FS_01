import React from 'react';
import { motion } from 'framer-motion';
import SocialIcon from './SocialIcon';

const Footer = () => {
    return (
        <footer style={{ padding: '2rem', backgroundColor: '#000', color: '#fff' }}>
            <div
                className="container"
                style={{
                    backgroundColor: '#1a1a1a',
                    borderRadius: '100px',
                    padding: '1.5rem 3rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}
            >
                <a href="mailto:shihanshiju6@gmail.com" style={{ fontSize: '1.1rem', fontWeight: 500 }}>
                    shihanshiju6@gmail.com
                </a>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    {['x', 'instagram', 'dribbble', 'linkedin'].map((type) => (
                        <SocialIcon
                            key={type}
                            type={type}
                            style={{ opacity: 0.8, color: 'inherit' }}
                        />
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;

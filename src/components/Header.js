import React from 'react';
import { motion } from 'framer-motion';

const navLinks = [
    { name: 'Work', path: '#work' },
    { name: 'Story', path: '#story' },
    { name: 'Process', path: '#process' },
    { name: 'Connect', path: '#contact' },
];

const SunIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '1rem' }}>
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
);

const Header = ({ onHelloClick }) => {
    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
                position: 'fixed',
                top: '2rem',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 100,
                width: 'auto'
            }}
        >
            <nav
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#1C1C1A', // Dark background matching the image
                    padding: '0.5rem 0.5rem 0.5rem 1.5rem',
                    borderRadius: '50px',
                    gap: '1.5rem',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
            >
                {/* Sun Icon */}
                <div style={{ color: '#fff', display: 'flex', alignItems: 'center' }}>
                    <SunIcon />
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            href={link.path}
                            whileHover={{ color: 'var(--accent-color)' }}
                            style={{
                                color: 'rgba(255, 255, 255, 0.7)',
                                fontSize: '0.95rem',
                                fontWeight: 500,
                                textDecoration: 'none',
                                cursor: 'pointer',
                                transition: 'color 0.2s'
                            }}
                        >
                            {link.name}
                        </motion.a>
                    ))}
                </div>

                {/* Button */}
                <motion.button
                    onClick={onHelloClick}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        backgroundColor: '#4A4A35', // Darker yellow/olive tone from reference
                        color: 'var(--accent-color)', // Bright yellow text
                        padding: '0.75rem 1.5rem',
                        borderRadius: '50px',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: 600,
                        marginLeft: '0.5rem'
                    }}
                >
                    HELLO
                </motion.button>
            </nav>
        </motion.header>
    );
};

export default Header;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SocialIcon from './SocialIcon';

// Configuration for letters and their images
const line1 = [
    { char: 'S', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop' },
    { char: 'H', image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2670&auto=format&fit=crop' },
    { char: 'I', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2670&auto=format&fit=crop' },
    { char: 'H', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2670&auto=format&fit=crop' },
    { char: 'A', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2670&auto=format&fit=crop' },
    { char: 'N', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2670&auto=format&fit=crop' },
];

const line2 = [
    { char: 'S', image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2670&auto=format&fit=crop' },
    { char: 'H', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2670&auto=format&fit=crop' },
    { char: 'O', image: 'https://images.unsplash.com/photo-1522252234503-e356532cafd5?q=80&w=2670&auto=format&fit=crop' },
    { char: 'U', image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2670&auto=format&fit=crop' },
    { char: 'K', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=2670&auto=format&fit=crop' },
    { char: 'A', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop' },
    { char: 'T', image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2670&auto=format&fit=crop' },
    { char: 'H', image: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?q=80&w=2670&auto=format&fit=crop' },
    { char: 'A', image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=2670&auto=format&fit=crop' },
    { char: 'L', image: 'https://images.unsplash.com/photo-1560732488-6b0df240254a?q=80&w=2670&auto=format&fit=crop' },
    { char: 'I', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2670&auto=format&fit=crop' },
];



const Letter = ({ item, onHover, onLeave }) => (
    <motion.span
        onMouseEnter={() => onHover(item)}
        onMouseLeave={onLeave}
        style={{
            display: 'inline-block',
            position: 'relative',
            cursor: 'pointer'
        }}
        whileHover={{
            scale: 1.1,
            color: 'var(--accent-color)',
            transition: { duration: 0.2 }
        }}
    >
        {item.char}
    </motion.span>
);

const Sparkles = () => {
    const random = (min, max) => Math.random() * (max - min) + min;
    const scribbles = Array.from({ length: 8 }).map((_, i) => ({
        id: i,
        x: random(-25, 25),
        y: random(-25, 25),
        scale: random(0.6, 1.4),
        delay: random(0, 0.2),
        rotation: random(0, 360)
    }));

    // Simple scribble paths
    const paths = [
        "M15.5 5.5C15.5 5.5 9 8 8 13.5C7 19 14.5 18 14.5 18", // Loop
        "M4 11.5C4 11.5 8 4 12.5 7.5C17 11 11 18.5 7 13.5", // Swirl
        "M5 7L9 11L13 5L17 13", // Zigzag
        "M12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20" // Circle arc
    ];

    return (
        <React.Fragment>
            <div style={{ position: 'absolute', left: '-40px', top: '50%', transform: 'translateY(-50%)', width: '30px', height: '60px', pointerEvents: 'none' }}>
                {scribbles.slice(0, 4).map((spark, i) => (
                    <motion.svg
                        key={`l-${spark.id}`}
                        width="24" height="24" viewBox="0 0 24 24"
                        fill="none"
                        stroke="#000"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ opacity: 0, scale: 0, rotate: spark.rotation }}
                        animate={{ opacity: 1, scale: spark.scale, x: -15, y: spark.y, rotate: spark.rotation + 45 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse", delay: spark.delay }}
                        style={{ position: 'absolute', top: '20%', left: 0 }}
                    >
                        <path d={paths[i % paths.length]} />
                    </motion.svg>
                ))}
            </div>
            <div style={{ position: 'absolute', right: '-40px', top: '50%', transform: 'translateY(-50%)', width: '30px', height: '60px', pointerEvents: 'none' }}>
                {scribbles.slice(4, 8).map((spark, i) => (
                    <motion.svg
                        key={`r-${spark.id}`}
                        width="24" height="24" viewBox="0 0 24 24"
                        fill="none"
                        stroke="#000"
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ opacity: 0, scale: 0, rotate: spark.rotation }}
                        animate={{ opacity: 1, scale: spark.scale, x: 15, y: spark.y, rotate: spark.rotation - 45 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse", delay: spark.delay }}
                        style={{ position: 'absolute', top: '20%', right: 0 }}
                    >
                        <path d={paths[i % paths.length]} />
                    </motion.svg>
                ))}
            </div>
        </React.Fragment>
    );
};

const Hero = () => {
    const [hoveredLetter, setHoveredLetter] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isConnectHovered, setIsConnectHovered] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <section
            style={{
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                paddingTop: '80px',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{
                        cursor: 'default',
                        userSelect: 'none',
                        lineHeight: 0.9,
                        // Responsive font sizes will be handled by CSS usually, but here is inline clamp from Global
                        fontSize: 'clamp(3rem, 13vw, 11rem)',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        fontFamily: 'var(--font-header)',
                        letterSpacing: '-0.02em',
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                        marginLeft: '-15rem' // Moved even further left
                    }}
                >
                    {/* Line 1: Left Aligned */}
                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                        {line1.map((item, index) => (
                            <Letter
                                key={`line1-${index}`}
                                item={item}
                                onHover={setHoveredLetter}
                                onLeave={() => setHoveredLetter(null)}
                            />
                        ))}
                    </div>

                    {/* Line 2: Left Aligned */}
                    <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '0.5rem' }}>
                        {line2.map((item, index) => (
                            <Letter
                                key={`line2-${index}`}
                                item={item}
                                onHover={setHoveredLetter}
                                onLeave={() => setHoveredLetter(null)}
                            />
                        ))}
                    </div>

                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{
                        marginTop: '3rem',
                        maxWidth: '700px',
                        fontSize: '1.75rem',
                        fontWeight: 400,
                        lineHeight: 1.4,
                        color: 'var(--text-secondary)'
                    }}
                >
                    <p>

                    </p>
                </motion.div>

                <div className="btn-container-tilted">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="annotation-script"
                    >
                        Tap this 'tiny' button to highlight your product =)
                    </motion.div>

                    <div
                        className="tilted-bezel"
                        onMouseEnter={() => setIsConnectHovered(true)}
                        onMouseLeave={() => setIsConnectHovered(false)}
                        style={{ position: 'relative' }}
                    >
                        <AnimatePresence>
                            {isConnectHovered && <Sparkles />}
                        </AnimatePresence>
                        <motion.button
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            className="btn-tilted"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 30px var(--accent-color)",
                                textShadow: "0 0 10px var(--accent-color)",
                                color: "var(--accent-color)",
                                borderColor: "var(--accent-color)"
                            }}
                            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                        >
                            Connect
                        </motion.button>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="hero-footer-compact"
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                        <a href="mailto:shihanshiju6@gmail.com" style={{ fontWeight: 500, color: '#000' }}>shihanshiju6@gmail.com</a>
                    </div>

                    <div className="social-icons-group" style={{ display: 'flex', gap: '0.5rem' }}>
                        {['x', 'instagram', 'dribbble', 'threads', 'linkedin'].map((type) => (
                            <SocialIcon
                                key={type}
                                type={type}
                                style={{ color: '#000', opacity: 0.6, transition: 'opacity 0.2s' }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Floating Image Popup */}
            <AnimatePresence>
                {hoveredLetter && hoveredLetter.image && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            position: 'fixed',
                            top: mousePos.y + 20,
                            left: mousePos.x + 20,
                            width: '200px',
                            height: '250px',
                            backgroundColor: '#fff',
                            borderRadius: '10px',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
                            zIndex: 10,
                            pointerEvents: 'none',
                            overflow: 'hidden',
                            transform: 'translate(-50%, -50%)'
                        }}
                    >
                        <img
                            src={hoveredLetter.image}
                            alt="Preview"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Hero;

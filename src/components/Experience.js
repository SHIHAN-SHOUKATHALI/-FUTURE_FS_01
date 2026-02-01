import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
    // 5 placeholders as requested
    const items = [1, 2, 3, 4, 5];

    return (
        <section style={{ padding: '4rem 0', backgroundColor: '#fff', overflow: 'hidden' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                {/* Header Quote */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        marginBottom: '4rem',
                        textAlign: 'center',
                        fontFamily: "'Caveat', cursive",
                        fontSize: '2.2rem',
                        color: 'rgba(0,0,0,0.5)',
                        maxWidth: '400px',
                        transform: 'rotate(-2deg)'
                    }}
                >
                    Every experience in my life is important and has taught me a lot
                </motion.div>

                {/* Timeline Container */}
                <div style={{ position: 'relative', width: '100%', maxWidth: '900px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

                    {/* Hand-drawn Line (SVG) - Increased width/viewBox to prevent arrow clipping */}
                    <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, transform: 'translateY(-50%)', zIndex: 0 }}>
                        <svg width="100%" height="60" viewBox="0 0 920 60" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
                            <motion.path
                                d="M0,30 Q150,15 300,30 T600,30 T900,30"
                                fill="none"
                                stroke="#000"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, ease: "easeInOut" }}
                            />
                            {/* Arrow Head - Adjusted coordinates for new viewBox */}
                            <motion.path
                                d="M880,15 L900,30 L880,45"
                                fill="none"
                                stroke="#000"
                                strokeWidth="4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ opacity: 0, pathLength: 0 }}
                                whileInView={{ opacity: 1, pathLength: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.8, duration: 0.3 }}
                            />
                        </svg>
                    </div>

                    {/* Timeline Items (Placeholders) */}
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 20,
                                // Speeding up stagger
                                delay: 0.2 + (index * 0.1)
                            }}
                            whileHover={{
                                scale: 1.2,
                                boxShadow: "0 0 25px var(--accent-color)",
                                borderColor: "var(--accent-color)",
                                backgroundColor: "#fff"
                            }}
                            style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                backgroundColor: '#f0f0f0',
                                border: '2px solid #000',
                                zIndex: 1,
                                position: 'relative', // To sit on top of the line
                                boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer'
                            }}
                        >
                            {/* Inner circle or icon placeholder */}
                            <div style={{ width: '60%', height: '60%', borderRadius: '50%', backgroundColor: '#e0e0e0' }}></div>
                        </motion.div>
                    ))}

                </div>

                {/* Years Labels */}
                <div style={{ width: '100%', maxWidth: '950px', display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontFamily: 'var(--font-header)', fontSize: '2rem', fontWeight: 700 }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: -5 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.6 }}
                    >
                        2026
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 5 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.8 }}
                    >
                        now
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default Experience;

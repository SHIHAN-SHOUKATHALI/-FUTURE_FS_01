import React from 'react';
import { motion } from 'framer-motion';

const Story = () => {
    return (
        <section id="story" style={{ padding: 'var(--section-padding)', backgroundColor: '#000', color: '#fff' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'start' }}>

                    {/* Left Column: Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 style={{ marginBottom: '3rem', color: '#fff', fontSize: '3.5rem' }}>My Story</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>

                                You can call me SHIHAN SHOUKATHALI, and I’m a student at RAJAGIRI COLLEGE OF SOCIAL SCIENCES and i am focused on full stack development , web develepment and i enjoy working with React,mern and have built projects like mini crm and iam currently working on discord like web app. I’m a creative and curious person who loves goals like learning new tech and turning ideas into live websites.
                            </p>
                            <p style={{ fontSize: '1.25rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>

                            </p>
                            <div style={{ marginTop: '2rem' }}>
                                <div style={{ fontSize: '4rem', fontWeight: 700, color: 'var(--accent-color)', lineHeight: 1 }}>6 month+</div>
                                <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.5rem' }}>Years Experience</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Polaroid Collage */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ position: 'relative', height: '600px' }}
                    >
                        {/* Polaroid 1 */}
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: '10%',
                            width: '300px',
                            padding: '1rem 1rem 3rem 1rem',
                            backgroundColor: '#fff',
                            transform: 'rotate(-5deg)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                        }}>
                            <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2670&auto=format&fit=crop" alt="Me" style={{ width: '100%', height: '300px', objectFit: 'cover', filter: 'grayscale(100%)' }} />
                        </div>

                        {/* Polaroid 2 */}
                        <div style={{
                            position: 'absolute',
                            top: '150px',
                            right: '10%',
                            width: '280px',
                            padding: '1rem 1rem 3rem 1rem',
                            backgroundColor: '#fff',
                            transform: 'rotate(8deg)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            zIndex: 1
                        }}>
                            <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop" alt="Work" style={{ width: '100%', height: '280px', objectFit: 'cover', filter: 'grayscale(100%)' }} />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Story;

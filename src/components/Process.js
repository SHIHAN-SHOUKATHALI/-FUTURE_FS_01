import React from 'react';
import { motion } from 'framer-motion';

const steps = [
    {
        number: '01',
        title: 'Discovery',
        description: 'We dive deep into your brand, goals, and audience.'
    },
    {
        number: '02',
        title: 'Design',
        description: 'I craft high-fidelity visuals and interactive prototypes.'
    },
    {
        number: '03',
        title: 'Code',
        description: 'Building pixel-perfect, performant, and scalable products.'
    },
    {
        number: '04',
        title: 'Launch',
        description: 'Testing, refining, and deploying for maximum impact.'
    }
];

const Process = () => {
    return (
        <section id="process" style={{ padding: 'var(--section-padding)', backgroundColor: '#fff', color: '#000' }}>
            <div className="container">
                <h2 style={{ marginBottom: '4rem', textAlign: 'center', textTransform: 'uppercase' }}>What my perfect collab looks like</h2>

                {/* Notebook Container */}
                <div style={{
                    backgroundColor: 'var(--accent-color)',
                    borderRadius: '20px',
                    padding: '4rem',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '4rem',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                }}>

                    {/* Left Page (Visuals) */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignContent: 'center' }}>
                        <div style={{ background: '#000', height: '200px', borderRadius: '8px' }}></div>
                        <div style={{ background: '#fff', height: '150px', borderRadius: '8px', alignSelf: 'end' }}></div>
                        <div style={{ background: '#fff', height: '150px', borderRadius: '8px' }}></div>
                        <div style={{ background: '#000', height: '200px', borderRadius: '8px' }}></div>
                    </div>

                    {/* Right Page (List) */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', justifyContent: 'center' }}>
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}
                            >
                                <div style={{ fontSize: '1.2rem', fontWeight: 700, border: '2px solid #000', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    {step.number}
                                </div>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.5rem' }}>{step.title}</h3>
                                    <p style={{ margin: 0, opacity: 0.7 }}>{step.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Process;

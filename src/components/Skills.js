import React, { useRef, useState, useMemo } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';

const skillsData = [
    { name: "React", size: 100 },
    { name: "Node.js", size: 90 },
    { name: "C++", size: 85 },
    { name: "JS", size: 80 },
    { name: "CSS", size: 75 },
    { name: "HTML", size: 75 },
    { name: "Next.js", size: 95 },
    { name: "Three.js", size: 100 },
    { name: "Framer", size: 85 },
    { name: "Git", size: 70 },
    // Interactive smileys
    { name: ":D", size: 70, isDecorative: true },
    { name: ";-)", size: 60, isDecorative: true },
    { name: "^_^", size: 65, isDecorative: true },
];

const SkillBall = ({ skill, containerRef }) => {
    const [isSelected, setIsSelected] = useState(false);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Constraints for random initial positions
    const initialX = useMemo(() => Math.random() * 70 + 15, []); // 15% to 85%
    const initialY = useMemo(() => Math.random() * 60 + 20, []); // 20% to 80%

    // Mouse proximity effect using Framer Motion hooks
    // This is a simplified version of repulsion: balls move slightly when mouse is near container
    const handleMouseMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    return (
        <motion.div
            drag
            dragConstraints={containerRef}
            dragElastic={0.1}
            dragMomentum={true}
            onClick={() => setIsSelected(!isSelected)}
            onMouseMove={handleMouseMove}
            initial={{
                opacity: 0,
                scale: 0,
                left: `${initialX}%`,
                top: `${initialY}%`
            }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.1, cursor: 'grab' }}
            whileDrag={{
                scale: 1.2,
                rotate: [0, -5, 5, 0], // Subtle wobble while dragging
                cursor: 'grabbing',
                zIndex: 100
            }}
            animate={{
                // Continuous floating animation
                y: [0, -15, 0],
                rotate: [0, 2, -2, 0],
                boxShadow: isSelected
                    ? "0 20px 40px rgba(0,0,0,0.3), inset 0 0 20px rgba(0,0,0,0.1)"
                    : "0 10px 20px rgba(0,0,0,0.1), inset 0 0 10px rgba(255,255,255,0.8)",
                scale: isSelected ? 1.15 : 1,
                border: isSelected ? "3px solid #000" : "2px solid #000",
            }}
            transition={{
                y: { repeat: Infinity, duration: 4 + Math.random() * 2, ease: "easeInOut" },
                rotate: { repeat: Infinity, duration: 5 + Math.random() * 2, ease: "easeInOut" },
                scale: { type: "spring", stiffness: 300, damping: 15 }
            }}
            style={{
                position: 'absolute',
                width: skill.size,
                height: skill.size,
                borderRadius: '50%',
                backgroundColor: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#000',
                fontWeight: 800,
                fontSize: '0.9rem',
                userSelect: 'none',
                // 3D/Glass look
                background: "radial-gradient(circle at 30% 30%, #ffffff 0%, #f0f0f0 45%, #e0e0e0 100%)",
                boxShadow: "0 10px 20px rgba(0,0,0,0.1), inset 0 -5px 10px rgba(0,0,0,0.05), inset 0 5px 10px rgba(255,255,255,0.8)",
            }}
        >
            <span style={{ position: 'relative', zIndex: 1 }}>{skill.name}</span>

            {/* Gloss Highlight Overlay */}
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '20%',
                width: '30%',
                height: '30%',
                background: 'rgba(255,255,255,0.6)',
                borderRadius: '50%',
                filter: 'blur(5px)',
                pointerEvents: 'none'
            }} />
        </motion.div>
    );
};

const Skills = () => {
    const containerRef = useRef(null);

    return (
        <section style={{ padding: 'var(--section-padding)', backgroundColor: '#fff', overflow: 'hidden' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', letterSpacing: '-0.02em' }}
                    >
                        THE PLAYGROUND
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ fontFamily: "'Caveat', cursive", fontSize: '1.5rem', color: 'rgba(0,0,0,0.5)' }}
                    >
                        Tools I use to create magic...
                    </motion.p>
                </div>

                <div
                    ref={containerRef}
                    style={{
                        width: '100%',
                        height: '700px',
                        backgroundColor: "var(--accent-color)", // Yellow background
                        borderRadius: '40px',
                        border: '3px solid #000', // Bold black outline
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: '0 30px 60px rgba(0,0,0,0.1), inset 0 0 100px rgba(0,0,0,0.05)',
                        cursor: 'crosshair',
                    }}
                >
                    {/* Animated Background blobs for depth */}
                    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.3 }}>
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                x: [0, 50, 0],
                                y: [0, 30, 0],
                                rotate: [0, 90, 0]
                            }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            style={{
                                position: 'absolute',
                                top: '-20%',
                                left: '10%',
                                width: '600px',
                                height: '600px',
                                background: 'radial-gradient(circle, rgba(255,213,0,1) 0%, rgba(255,213,0,0) 70%)',
                                filter: 'blur(60px)',
                                mixBlendMode: 'multiply'
                            }}
                        />
                        <motion.div
                            animate={{
                                scale: [1, 1.3, 1],
                                x: [0, -40, 0],
                                y: [0, -50, 0]
                            }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            style={{
                                position: 'absolute',
                                bottom: '-10%',
                                right: '5%',
                                width: '500px',
                                height: '500px',
                                background: 'radial-gradient(circle, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0) 70%)',
                                filter: 'blur(40px)'
                            }}
                        />
                    </div>

                    {/* Skill Balls */}
                    {skillsData.map((skill, index) => (
                        <SkillBall key={index} skill={skill} containerRef={containerRef} />
                    ))}

                    {/* Instruction Tag */}
                    <div style={{
                        position: 'absolute',
                        bottom: '30px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: '#000',
                        color: '#fff',
                        padding: '0.5rem 1.5rem',
                        borderRadius: '50px',
                        fontSize: '1.1rem',
                        fontFamily: "'Caveat', cursive",
                        pointerEvents: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                    }}>
                        <span>☝️</span> Grab & Drag
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;

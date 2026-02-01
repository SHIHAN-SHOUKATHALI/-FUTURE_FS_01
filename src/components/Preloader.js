import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onComplete }) => {
    const text = "WELCOME";
    const [typingComplete, setTypingComplete] = useState(false);

    useEffect(() => {
        // Trigger falling animation after typing is roughly done
        const timer = setTimeout(() => {
            setTypingComplete(true);
        }, text.length * 200 + 500); // 200ms per letter + 500ms pause

        // Trigger completion (remove preloader) after falling animation
        const completeTimer = setTimeout(() => {
            onComplete();
        }, text.length * 200 + 500 + 1000); // + 1s for falling

        return () => {
            clearTimeout(timer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    const letterVariants = {
        hidden: { opacity: 0 },
        visible: (i) => ({
            opacity: 1,
            transition: {
                delay: i * 0.2, // Slow typing
                duration: 0.1
            }
        }),
        falling: (i) => ({
            y: 1200, // Fell further
            x: (Math.random() - 0.5) * 400, // Random scatter horizontal
            rotate: (Math.random() - 0.5) * 720, // More rotation
            opacity: 0,
            transition: {
                delay: i * 0.05, // Faster stagger
                duration: 1.2,
                ease: [0.6, -0.05, 0.01, 0.99] // Custom easing for "heavy" fall
            }
        })
    };

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: '#000', // Black background for contrast
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999,
                overflow: 'hidden'
            }}
        >
            <div style={{ display: 'flex', overflow: 'hidden' }}>
                {text.split('').map((char, i) => (
                    <motion.span
                        key={i}
                        custom={i}
                        variants={letterVariants}
                        initial="hidden"
                        animate={typingComplete ? "falling" : "visible"}
                        style={{
                            fontSize: 'clamp(4rem, 15vw, 10rem)',
                            fontWeight: 900,
                            fontFamily: 'var(--font-header)',
                            color: 'var(--accent-color)', // Yellow
                            display: 'inline-block',
                            margin: '0 0.2rem'
                        }}
                    >
                        {char}
                    </motion.span>
                ))}
            </div>
        </motion.div>
    );
};

export default Preloader;

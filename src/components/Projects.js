import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DrawingArrow = ({ isHovered }) => {
    return (
        <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginLeft: '0.75rem' }}
        >
            <motion.path
                d="M6 16H26M26 16L18 8M26 16L18 24"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 1, opacity: 0.3 }}
                animate={isHovered ? { pathLength: 1, opacity: 1, x: 5 } : { pathLength: 1, opacity: 0.3, x: 0 }}
                transition={{ duration: 0.3 }}
            />
        </svg>
    );
};

const ProjectCard = ({ project, index }) => {
    const [isHovered, setIsHovered] = useState(false);
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                marginBottom: '8rem',
                width: '65%',
                alignSelf: isEven ? 'flex-start' : 'flex-end',
                marginTop: index === 0 ? '0' : '-8rem', // Vertical overlap
                zIndex: isHovered ? 2 : 1
            }}
        >
            {/* Device-like White Frame */}
            <div
                style={{
                    backgroundColor: '#fff',
                    padding: '1rem',
                    borderRadius: '20px',
                    border: '1px solid rgba(0,0,0,0.05)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                    marginBottom: '1.5rem',
                    overflow: 'hidden',
                    position: 'relative'
                }}
            >
                <div
                    style={{
                        backgroundColor: '#F9F9FB',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        height: '400px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <motion.img
                        src={project.imageUrl}
                        alt={project.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
                        transition={{ duration: 0.6 }}
                    />
                </div>
            </div>

            {/* Project Info */}
            <div style={{ paddingLeft: '0.2rem', textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.1rem', justifyContent: 'flex-start' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 500, margin: 0, color: '#000', textTransform: 'none' }}>{project.title}</h3>
                    <DrawingArrow isHovered={isHovered} />
                </div>
                <p style={{ fontSize: '0.9rem', color: '#888', fontWeight: 400, margin: 0, textAlign: 'left' }}>
                    {project.category || ''}
                </p>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/projects')
            .then(res => res.json())
            .then(data => {
                if (data.length > 0) setProjects(data);
                else setProjects(dummyProjects);
            })
            .catch(() => setProjects(dummyProjects));
    }, []);

    const dummyProjects = [
        {
            _id: '1',
            title: '',
            category: '',
            imageUrl: '',
            description: '...............'
        },
        {
            _id: '2',
            title: '',
            category: '',
            imageUrl: '',
            description: '.'
        }
    ];

    return (
        <section id="work" style={{ padding: 'var(--section-padding)', backgroundColor: '#fff', color: '#000' }}>
            <div className="container">
                <div style={{ position: 'relative', marginBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{
                            fontSize: '2.25rem',
                            fontFamily: 'var(--font-header)', // Or Inter
                            fontFamily: "'Caveat', cursive",
                            color: 'rgba(0,0,0,0.3)',
                            alignSelf: 'flex-end',
                            marginRight: '25%',
                            marginBottom: '1rem',
                            zIndex: 1
                        }}
                    >
                        from 2026 'til today



                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        style={{
                            marginBottom: 0,
                            fontSize: 'clamp(2rem, 6vw, 4rem)',
                            fontWeight: 900,
                            textTransform: 'uppercase',
                            letterSpacing: '-0.04em',
                            textAlign: 'center'
                        }}
                    >
                        MY LATEST WORK
                    </motion.h2>
                </div>


                <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                    {projects.map((project, index) => (
                        <ProjectCard key={project._id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

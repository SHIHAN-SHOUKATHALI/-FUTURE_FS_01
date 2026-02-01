const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET all projects
router.get('/projects', async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new project (for admin/seeding purposes)
router.post('/projects', async (req, res) => {
    const project = new Project({
        title: req.body.title,
        description: req.body.description,
        imageUrl: req.body.imageUrl,
        link: req.body.link,
        category: req.body.category
    });

    try {
        const newProject = await project.save();
        res.status(201).json(newProject);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// POST contact form (simulated)
router.post('/contact', (req, res) => {
    // In a real app, send email here using nodemailer
    const { name, email, message } = req.body;
    console.log('Contact Request:', { name, email, message });
    res.json({ message: 'Message received!' });
});

module.exports = router;

const mongoose = require('mongoose');
const Project = require('./models/Project');
require('dotenv').config();

const projects = [
    {
        title: 'Flux Finance',
        description: 'The next generation of decentralized lending.',
        imageUrl: 'https://images.unsplash.com/photo-1639322537228-ad7127ef94f4?q=80&w=2664&auto=format&fit=crop',
        link: '#',
        category: 'Web3 / DeFi'
    },
    {
        title: 'Lumina Interface',
        description: 'A glowing interface for data visualization.',
        imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
        link: '#',
        category: 'SaaS Design'
    },
    {
        title: 'Nexus Brand',
        description: 'Complete identity system for a tech giant.',
        imageUrl: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2727&auto=format&fit=crop',
        link: '#',
        category: 'Branding'
    }
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio')
    .then(async () => {
        console.log('Connected to MongoDB for seeding');
        await Project.deleteMany({});
        await Project.insertMany(projects);
        console.log('Database seeded!');
        mongoose.connection.close();
    })
    .catch(err => {
        console.error(err);
        mongoose.connection.close();
    });

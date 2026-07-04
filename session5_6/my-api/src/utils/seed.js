const bcrypt = require('bcryptjs');
// const fs = require('fs');
const path = require('path');

// const DATA_DIR = path.join(__dirname, '..', 'data');

// if (!fs.existsSync(DATA_DIR)) {
//   fs.mkdirSync(DATA_DIR, { recursive: true });
// }
require('dotenv').config(); // to ensure i am able to load my env
const mongoose = require('mongoose');
const db = require('./dataStore'); 


const SALT = 10;

async function seed() {
  const mongoUri = process.env.MONGO_URI || '';
  console.log({mongoUri})
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB for seeding data.');

  const User=mongoose.models.User;
  const Project=mongoose.models.Project;
  const Comment=mongoose.models.Comment;

  // before seed i need to make sure my db is clear
  await User.deleteMany({});
  await Project.deleteMany({});
  await Comment.deleteMany({});


  const adminHash = await bcrypt.hash('admin123', SALT);
  const devHash = await bcrypt.hash('dev123', SALT);

  const users = [
    {
      _id: 'u1',
      name: 'Admin User',
      email: 'admin@devhub.com',
      password: adminHash,
      role: 'admin',
      avatar: '',
      skills: ['Management', 'DevOps'],
      bio: 'Platform administrator',
      github: '',
      linkedin: '',
      isBlocked: false,
      createdAt: '2024-01-01T00:00:00.000Z',
    },
    {
      _id: 'u2',
      name: 'Alice Johnson',
      email: 'alice@devhub.com',
      password: devHash,
      role: 'developer',
      avatar: '',
      skills: ['React', 'TypeScript', 'Node.js'],
      bio: 'Frontend developer who loves building UIs',
      github: 'https://github.com/alice',
      linkedin: '',
      isBlocked: false,
      createdAt: '2024-01-10T00:00:00.000Z',
    },
    {
      _id: 'u3',
      name: 'Bob Smith',
      email: 'bob@devhub.com',
      password: devHash,
      role: 'developer',
      avatar: '',
      skills: ['Python', 'Django', 'PostgreSQL'],
      bio: 'Backend engineer focused on scalable APIs',
      github: 'https://github.com/bob',
      linkedin: '',
      isBlocked: false,
      createdAt: '2024-01-15T00:00:00.000Z',
    },
    {
      _id: 'u4',
      name: 'Carol White',
      email: 'carol@devhub.com',
      password: devHash,
      role: 'developer',
      avatar: '',
      skills: ['Vue.js', 'Node.js', 'MongoDB'],
      bio: 'Full stack developer with 5 years of experience',
      github: 'https://github.com/carol',
      linkedin: '',
      isBlocked: false,
      createdAt: '2024-01-20T00:00:00.000Z',
    },
  ];

  const projects = [
    {
      _id: 'p1',
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform with cart, checkout, and payment integration.',
      techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      githubUrl: 'https://github.com/alice/ecommerce',
      liveUrl: 'https://ecommerce-demo.vercel.app',
      ownerId: 'u2',
      ownerName: 'Alice Johnson',
      likes: ['u3', 'u4'],
      createdAt: '2024-02-01T00:00:00.000Z',
    },
    {
      _id: 'p2',
      title: 'REST API Boilerplate',
      description: 'Production-ready Node.js REST API with JWT auth, rate limiting, and logging.',
      techStack: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
      githubUrl: 'https://github.com/bob/api-boilerplate',
      liveUrl: '',
      ownerId: 'u3',
      ownerName: 'Bob Smith',
      likes: ['u2'],
      createdAt: '2024-02-10T00:00:00.000Z',
    },
    {
      _id: 'p3',
      title: 'Task Management App',
      description: 'Kanban-style task manager with real-time updates using WebSockets.',
      techStack: ['Vue.js', 'Node.js', 'Socket.io', 'MongoDB'],
      githubUrl: 'https://github.com/carol/taskmanager',
      liveUrl: 'https://taskmanager-demo.netlify.app',
      ownerId: 'u4',
      ownerName: 'Carol White',
      likes: ['u2', 'u3'],
      createdAt: '2024-02-20T00:00:00.000Z',
    },
    {
      _id: 'p4',
      title: 'Weather Dashboard',
      description: 'Real-time weather dashboard using OpenWeather API with charts and forecasts.',
      techStack: ['React', 'TypeScript', 'Chart.js'],
      githubUrl: 'https://github.com/alice/weather',
      liveUrl: 'https://weather-alice.vercel.app',
      ownerId: 'u2',
      ownerName: 'Alice Johnson',
      likes: [],
      createdAt: '2024-03-01T00:00:00.000Z',
    },
  ];

  const comments = [
    {
      _id: 'c1',
      projectId: 'p1',
      userId: 'u3',
      userName: 'Bob Smith',
      message: 'Great work! The checkout flow is very smooth.',
      createdAt: '2024-02-05T00:00:00.000Z',
    },
    {
      _id: 'c2',
      projectId: 'p1',
      userId: 'u4',
      userName: 'Carol White',
      message: 'Impressive UI. Did you use Tailwind or custom CSS?',
      createdAt: '2024-02-06T00:00:00.000Z',
    },
    {
      _id: 'c3',
      projectId: 'p2',
      userId: 'u2',
      userName: 'Alice Johnson',
      message: 'This boilerplate saved me hours of setup. Thanks!',
      createdAt: '2024-02-12T00:00:00.000Z',
    },
    {
      _id: 'c4',
      projectId: 'p3',
      userId: 'u2',
      userName: 'Alice Johnson',
      message: 'The real-time updates work perfectly. Love the drag and drop!',
      createdAt: '2024-02-22T00:00:00.000Z',
    },
  ];



  await User.insertMany(users);
  await Project.insertMany(projects);
  await Comment.insertMany(comments);
  // fs.writeFileSync(path.join(DATA_DIR, 'users.json'), JSON.stringify(users, null, 2));
  // fs.writeFileSync(path.join(DATA_DIR, 'projects.json'), JSON.stringify(projects, null, 2));
  // fs.writeFileSync(path.join(DATA_DIR, 'comments.json'), JSON.stringify(comments, null, 2));

  console.log('✅ Seed data created successfully!');
  console.log('');
  console.log('Test accounts:');
  console.log('  Admin:     admin@devhub.com  / admin123');
  console.log('  Developer: alice@devhub.com  / dev123');
  console.log('  Developer: bob@devhub.com    / dev123');
  console.log('  Developer: carol@devhub.com  / dev123');
}

seed().catch(console.error);
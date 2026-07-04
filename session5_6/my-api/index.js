require('dotenv').config();
const express = require('express');
const cors = require('cors');

const mongoose=require('mongoose');

const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/users');
const projectRoutes = require('./src/routes/projects');
const commentRoutes = require('./src/routes/comments');

const app = express();

mongoose.connect(process.env.MONGO_URI||'')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Error connecting to MongoDB:', err));

console.log("my envs are populated ",process.env.MONGO_URI,process.env.PORT,process.env.JWT_SECRET,process.env.JWT_EXPIRES_IN,process.env.DEV_HUB_URI);

app.use(cors({ origin: process.env.DEV_HUB_URI || 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/projects/:projectId/comments', commentRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`DevHub API running on http://localhost:${PORT}`);
  console.log(`Run "npm run seed" first if data files don't exist.`);
});
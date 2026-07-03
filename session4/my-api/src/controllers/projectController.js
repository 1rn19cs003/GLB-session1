const { v4: uuidv4 } = require('uuid');
const db = require('../utils/dataStore');

function getAllProjects(req, res) {
  let projects = db.projects.findAll();

  const { search, tech } = req.query;
  if (search) {
    const q = search.toLowerCase();
    projects = projects.filter(
      p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }
  if (tech) {
    projects = projects.filter(p =>
      p.techStack.map(t => t.toLowerCase()).includes(tech.toLowerCase())
    );
  }

  res.json(projects);
}

function getProjectById(req, res) {
  const project = db.projects.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
}

function createProject(req, res) {
  const { title, description, techStack, githubUrl, liveUrl } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: 'Title and description are required' });
  }

  const owner = db.users.findById(req.user.id);
  const project = db.projects.create({
    _id: uuidv4(),
    title,
    description,
    techStack: techStack || [],
    githubUrl: githubUrl || '',
    liveUrl: liveUrl || '',
    ownerId: req.user.id,
    ownerName: owner ? owner.name : req.user.name,
    likes: [],
    createdAt: new Date().toISOString(),
  });

  res.status(201).json(project);
}

function updateProject(req, res) {
  const project = db.projects.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  if (project.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized to update this project' });
  }

  const { title, description, techStack, githubUrl, liveUrl } = req.body;
  const updated = db.projects.update(req.params.id, { title, description, techStack, githubUrl, liveUrl });
  res.json(updated);
}

function deleteProject(req, res) {
  const project = db.projects.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  if (project.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized to delete this project' });
  }

  db.projects.delete(req.params.id);
  db.comments.deleteWhere(c => c.projectId === req.params.id);
  res.json({ message: 'Project deleted' });
}

function toggleLike(req, res) {
  const project = db.projects.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  const userId = req.user.id;
  const likes = project.likes.includes(userId)
    ? project.likes.filter(id => id !== userId)
    : [...project.likes, userId];

  const updated = db.projects.update(req.params.id, { likes });
  res.json(updated);
}

module.exports = { getAllProjects, getProjectById, createProject, updateProject, deleteProject, toggleLike };

const { v4: uuidv4 } = require('uuid');
const db = require('../utils/dataStore');

async function getAllProjects(req, res) {
  try {
    let projects = await db.projects.findAll();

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
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function getProjectById(req, res) {
  try {
    const project = await db.projects.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function createProject(req, res) {
  try {
    const { title, description, techStack, githubUrl, liveUrl } = req.body;
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const owner = await db.users.findById(req.user.id);
    const project = await db.projects.create({
      _id: uuidv4(),
      title,
      description,
      techStack: techStack || [],
      githubUrl: githubUrl || '',
      liveUrl: liveUrl || '',
      ownerId: req.user.id,
      ownerName: owner ? owner.name : req.user.name,
      likes: [],
      createdAt: new Date(),
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function updateProject(req, res) {
  try {
    const project = await db.projects.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (project.ownerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this project' });
    }

    const { title, description, techStack, githubUrl, liveUrl } = req.body;
    const updated = await db.projects.update(req.params.id, { title, description, techStack, githubUrl, liveUrl });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function deleteProject(req, res) {
  try {
    const project = await db.projects.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (project.ownerId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this project' });
    }

    await db.projects.delete(req.params.id);
    await db.comments.deleteWhere({ projectId: req.params.id });
    res.json({ message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

async function toggleLike(req, res) {
  try {
    const project = await db.projects.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    const userId = req.user.id;
    const likes = project.likes.includes(userId)
      ? project.likes.filter(id => id !== userId)
      : [...project.likes, userId];

    const updated = await db.projects.update(req.params.id, { likes });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
}

module.exports = { getAllProjects, getProjectById, createProject, updateProject, deleteProject, toggleLike };

const mongoose = require('mongoose');

// const fs = require('fs');
// const path = require('path');

// const DATA_DIR = path.join(__dirname, '..', 'data');

// function ensureDataDir() {
//   if (!fs.existsSync(DATA_DIR)) {
//     fs.mkdirSync(DATA_DIR, { recursive: true });
//   }
// }

// function readJSON(filename) {
//   ensureDataDir();
//   const filePath = path.join(DATA_DIR, filename);
//   if (!fs.existsSync(filePath)) return [];
//   const raw = fs.readFileSync(filePath, 'utf8');
//   return JSON.parse(raw);
// }

// function writeJSON(filename, data) {
//   ensureDataDir();
//   const filePath = path.join(DATA_DIR, filename);
//   fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
// }

const userSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'developer' },
  avatar: { type: String, default: '' },
  skills: [{ type: String }],
  bio: { type: String, default: '' },
  github: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  isBlocked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
}, { _id: false });

const projectSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: [{ type: String }],
  githubUrl: { type: String, default: '' },
  liveUrl: { type: String, default: '' },
  ownerId: { type: String, required: true },
  ownerName: { type: String, required: true },
  likes: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
}, { _id: false });

const commentSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  projectId: { type: String, required: true },
  userId: { type: String, required: true },
  userName: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
}, { _id: false });

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
const Comment = mongoose.models.Comment || mongoose.model('Comment', commentSchema);


const db = {
  users: {
    findAll: async () => await User.find().lean(),
    findById: async (id) => await User.findById({_id:id}).lean(),
    findOne: async (query) => await User.findOne(query).lean(),
    create: async (doc) => {
      const user = new User(doc);
      await user.save();
      return user.toObject();
    },
    update: async (id, updates) => {
      const updated = await User.findOneAndUpdate({ _id: id }, { $set: updates }, { new: true }).lean();
      return updated;
    },
    delete: async (id) => {
      await User.deleteOne({ _id: id });
    },
  },

  projects: {
    findAll: async () => await Project.find().lean(),
    findById: async (id) => await Project.findOne({ _id: id }).lean(),
    findOne: async (query) => await Project.findOne(query).lean(),
    findWhere: async (query) => await Project.find(query).lean(),
    create: async (doc) => {
      const project = new Project(doc);
      await project.save();
      return project.toObject();
    },
    update: async (id, updates) => {
      const updated = await Project.findOneAndUpdate({ _id: id }, { $set: updates }, { new: true }).lean();
      return updated;
    },
    delete: async (id) => {
      await Project.deleteOne({ _id: id });
    },
  },

  comments: {
    findAll: async () => await Comment.find().lean(),
    findWhere: async (query) => await Comment.find(query).lean(),
    create: async (doc) => {
      const comment = new Comment(doc);
      await comment.save();
      return comment.toObject();
    },
    delete: async (id) => {
      await Comment.deleteOne({ _id: id });
    },
    deleteWhere: async (query) => {
      await Comment.deleteMany(query);
    },
  },
};

module.exports = db;
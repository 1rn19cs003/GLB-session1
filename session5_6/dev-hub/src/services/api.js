import axios from 'axios'
// const mockUser = {
//   _id: 'user_1',
//   name: 'Demo Admin',
//   email: 'admin@devhub.com',
//   role: 'admin',
//   bio: 'Full-stack developer and community builder.',
//   skills: ['React', 'Node.js', 'MongoDB'],
//   github: 'https://github.com/admin',
//   createdAt: new Date().toISOString()
// };

const mockProjects = [
  {
    _id: 'proj_1',
    title: 'React Dashboard',
    description: 'A beautiful analytics dashboard built with Vite and React.',
    techStack: ['React', 'Chart.js', 'CSS'],
    ownerId: 'user_1',
    ownerName: 'Demo Admin',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    likes: ['user_2'],
    createdAt: new Date().toISOString()
  },
  {
    _id: 'proj_2',
    title: 'E-commerce API',
    description: 'RESTful API for an online store using Express.',
    techStack: ['Node.js', 'Express', 'MongoDB'],
    ownerId: 'user_2',
    ownerName: 'Alice Dev',
    githubUrl: 'https://github.com',
    likes: [],
    createdAt: new Date().toISOString()
  }
];

// const mockDevelopers = [
//   mockUser,
//   {
//     _id: 'user_2',
//     name: 'Alice Dev',
//     email: 'alice@devhub.com',
//     role: 'developer',
//     bio: 'Backend specialist.',
//     skills: ['Node.js', 'Python'],
//     github: 'https://github.com/alice',
//     createdAt: new Date().toISOString()
//   }
// ];

const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

const getandCheckToken = () => {
  const token = api.defaults.headers.common['Authorization'];
  if (!token) {
    throw new Error('No token found. Please log in.');
  }
  return token;
}
const api = {
  baseUrl: 'http://localhost:3000/api',
  defaults: {
    headers: { common: {} }
  },

  get: async (url) => {
    await delay();
    if (url === '/auth/me') {
      const token = getandCheckToken();
      console.log({token})
      const response = await axios.get(`${api.baseUrl}${url}`, {
        Authorization: token
      })
      return {
        data: response.data
      }
    };
    if (url === '/projects') return { data: mockProjects };
    if (url === '/users') {
      const token = getandCheckToken();
      const userResponse = await axios.get(`${api.baseUrl}${url}`, {
        Authorization: token
      });
      console.log({userResponse})
      return userResponse;
    }

    if (url.startsWith('/projects/') && !url.includes('comments')) {
      const project = mockProjects.find(p => url.includes(p._id));
      return { data: project || mockProjects[0] };
    }

    if (url.includes('/comments')) return { data: [] };
    if (url.startsWith('/users/')) {
      const token = getandCheckToken();
      const userResponse = await axios.get(`${api.baseUrl}${url}`, {
        Authorization: token
      });
      return userResponse;
    };

    return { data: {} };
  },

  post: async (url, data) => {
    if (url === '/auth/login' || url === '/auth/register') {
      const userResponse = await axios.post(`${api.baseUrl}${url}`, data);
      return userResponse
    }

    if (url.includes('/like')) {
      const project = mockProjects[0];
      return { data: { ...project, likes: [...project.likes, 'user_1'] } };
    }

    return { data: { _id: Math.random().toString(), ...data, createdAt: new Date() } };
  },

  put: async (url, data) => {
    await delay();
    return { data: { ...data, _id: 'updated_id' } };
  },

  delete: async (url) => {
    await delay();
    return { data: { success: true } };
  }
};

export default api;
import axios from 'axios';

const api = axios.create({
  // This will look for a variable named VITE_API_URL, 
  // and fallback to localhost if it's not found.
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

export default api;
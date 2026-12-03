
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://10.90.154.83:5006',
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export default api;

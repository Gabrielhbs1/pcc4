import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Troque pelo IP da sua máquina onde o Node.js estiver rodando
// Ex: 'http://192.168.0.10:3000'
const api = axios.create({
  baseURL: 'http://localhost:3000/api', 
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@academia:token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
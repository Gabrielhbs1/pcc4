import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  // COLOQUE O IP DA SUA MÁQUINA AQUI (Ex: http://192.168.1.15:5000)
  baseURL: 'http://192.168.56.1:5006', 
});

export default api;
import axios from 'axios';
const API_URL = 'http://localhost:3500';

export default axios.create ({
    baseURL: API_URL,
})
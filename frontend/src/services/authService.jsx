import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5001/api';

// Configure axios instance with authorization header
const authAxios = axios.create({
  baseURL: API_URL,
  withCredentials: true // Add this for CORS with credentials
});

// Add authorization header to requests if token exists
authAxios.interceptors.request.use(
  config => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Handle Google authentication
// Handle Google authentication
export const authenticateWithGoogle = async (tokenId) => {
  try {
    // Simplify the request
    const response = await axios({
      method: 'post',
      url: `${API_URL}/auth/google`,
      data: { token_id: tokenId },
      withCredentials: false // Try without credentials first
    });
    
    if (response.data && response.data.token) {
      localStorage.setItem('authToken', response.data.token);
    }
    
    return response.data;
  } catch (error) {
    console.error('Google authentication error:', error);
    throw error;
  }
};

// Verify token validity
export const verifyToken = async (token) => {
  try {
    console.log("Sending verification request with token");
    const response = await axios.get(`${API_URL}/auth/validate`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    
    console.log("Token validation response:", response.data);
    
    if (response.data && response.data.user) {
      return response.data.user;
    } else {
      throw new Error("Invalid response format");
    }
  } catch (error) {
    console.error('Token verification error:', error);
    throw error;
  }
};

// Update user profile - already using authAxios which has withCredentials
export const updateUserProfile = async (profileData) => {
  try {
    const response = await authAxios.put('/users/profile', profileData);
    return response.data;
  } catch (error) {
    console.error('Profile update error:', error);
    throw error;
  }
};

// Update artisan details - already using authAxios which has withCredentials
export const updateArtisanDetails = async (artisanData) => {
  try {
    const response = await authAxios.post('/users/artisan-details', artisanData);
    return response.data;
  } catch (error) {
    console.error('Artisan details update error:', error);
    throw error;
  }
};

// Logout
export const logoutUser = async () => {
  try {
    await authAxios.post('/auth/logout');
    localStorage.removeItem('authToken');
  } catch (error) {
    console.error('Logout error:', error);
    localStorage.removeItem('authToken'); // Logout locally even if API fails
  }
};
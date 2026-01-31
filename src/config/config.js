// API Configuration
// Change this to your backend URL

const config = {
  // Development
  development: {
    API_URL: 'http://localhost:3000',
  },
  // Production
  production: {
    API_URL: 'https://your-backend-domain.com',
  },
};

const environment = process.env.NODE_ENV || 'development';

export default config[environment];

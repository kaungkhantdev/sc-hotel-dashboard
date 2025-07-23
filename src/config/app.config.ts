export interface AppConfig {
  app: {
    name: string;
    version: string;
    description: string;
    environment: 'development' | 'staging' | 'production';
  };
  api: {
    baseUrl: string;
    timeout: number;
    retryAttempts: number;
  };
  auth: {
    tokenKey: string;
    refreshTokenKey: string;
    tokenExpiry: number;
  };
  ui: {
    theme: 'light' | 'dark' | 'auto';
    defaultLanguage: string;
    itemsPerPage: number;
  };
  
}

const config: AppConfig = {
  app: {
    name: process.env.APP_NAME || 'My React App',
    version: process.env.APP_VERSION || '1.0.0',
    description: 'A modern React application',
    environment: (process.env.NODE_ENV as AppConfig['app']['environment']) || 'development',
  },
  api: {
    baseUrl: process.env.APP_API_BASE_URL || 'http://localhost:3001/api',
    timeout: parseInt(process.env.APP_API_TIMEOUT || '10000'),
    retryAttempts: parseInt(process.env.APP_API_RETRY_ATTEMPTS || '3'),
  },
  auth: {
    tokenKey: 'auth_token',
    refreshTokenKey: 'refresh_token',
    tokenExpiry: parseInt(process.env.APP_TOKEN_EXPIRY || '3600'), // 1 hour in seconds
  },
  ui: {
    theme: (process.env.APP_DEFAULT_THEME as AppConfig['ui']['theme']) || 'light',
    defaultLanguage: process.env.APP_DEFAULT_LANGUAGE || 'en',
    itemsPerPage: parseInt(process.env.APP_ITEMS_PER_PAGE || '10'),
  },
};

// Helper functions to access config values
export const getApiUrl = (endpoint: string): string => {
  return `${config.api.baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
};

export const isProduction = (): boolean => {
  return config.app.environment === 'production';
};

export const isDevelopment = (): boolean => {
  return config.app.environment === 'development';
};

export default config;
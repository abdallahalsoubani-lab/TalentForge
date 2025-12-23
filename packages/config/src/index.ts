export const appConfig = {
  mode: process.env.APP_MODE || 'demo',
  isDemoMode: process.env.APP_MODE === 'demo',
  isProdMode: process.env.APP_MODE === 'prod',
};

export const authConfig = {
  jwtSecret: process.env.JWT_SECRET || 'your-super-secret-jwt-key',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  refreshTokenExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '30d',
};

export const databaseConfig = {
  url: process.env.DATABASE_URL || 'postgresql://talentforge:talentforge_dev@localhost:5432/talentforge',
};

export const redisConfig = {
  url: process.env.REDIS_URL || 'redis://localhost:6379',
};

export const openAIConfig = {
  apiKey: process.env.OPENAI_API_KEY || '',
  model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
  maxTokens: parseInt(process.env.OPENAI_MAX_TOKENS || '2000', 10),
};

export const serverConfig = {
  port: parseInt(process.env.PORT || '3001', 10),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  backendUrl: process.env.BACKEND_URL || 'http://localhost:3001',
};

export const fileConfig = {
  uploadDir: process.env.UPLOAD_DIR || './uploads',
  maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760', 10), // 10MB
};

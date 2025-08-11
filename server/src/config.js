require('dotenv').config();

// Validate required environment variables
const requiredEnvVars = ['MYSQL_USER', 'MYSQL_PASS', 'JWT_SECRET'];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar] && process.env.NODE_ENV === 'production') {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}

module.exports = {
  port: process.env.PORT || 4000,
  environment: process.env.NODE_ENV || 'development',
  
  jwt: {
    secret: process.env.JWT_SECRET || 'dev-secret-change-this-for-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    issuer: process.env.JWT_ISSUER || 'rating-app',
    audience: process.env.JWT_AUDIENCE || 'rating-app-users'
  },
  
  db: {
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: parseInt(process.env.MYSQL_PORT || '3306', 10),
    database: process.env.MYSQL_DB || 'rating_db',
    username: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASS || 'Ajinkya@18',
    dialect: 'mysql',
    pool: {
      max: parseInt(process.env.DB_POOL_MAX || '5', 10),
      min: parseInt(process.env.DB_POOL_MIN || '0', 10),
      acquire: parseInt(process.env.DB_POOL_ACQUIRE || '30000', 10),
      idle: parseInt(process.env.DB_POOL_IDLE || '10000', 10)
    },
    logging: process.env.DB_LOGGING === 'true' ? console.log : false
  },
  
  security: {
    saltRounds: parseInt(process.env.SALT_ROUNDS || '12', 10),
    rateLimit: {
      windowMs: parseInt(process.env.RATE_LIMIT_WINDOW || '15', 10) * 60 * 1000, // 15 minutes
      max: parseInt(process.env.RATE_LIMIT_MAX || '100', 10)
    }
  }
};
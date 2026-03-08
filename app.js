const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');
const { apiLimiter, strictLimiter } = require('./middlewares/security');

// Import routes
const healthRoutes = require('./routes/healthRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

// ==================== SECURITY MIDDLEWARE ====================

// 1. Helmet - Sets secure HTTP headers
app.use(helmet({
  contentSecurityPolicy: false, // Disabled for Swagger UI to work
  crossOriginEmbedderPolicy: false
}));

// 2. CORS - Restrict to allowed origins only
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:5173', 'http://localhost:3000']; // Default for development

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true,
  optionsSuccessStatus: 200
}));

// 3. JSON payload size limit - Prevents large payload DoS attacks
app.use(express.json({ 
  limit: process.env.JSON_PAYLOAD_LIMIT || '10kb' 
}));

app.use(express.urlencoded({ 
  extended: true, 
  limit: process.env.JSON_PAYLOAD_LIMIT || '10kb' 
}));

// 4. Rate limiting - General API protection
app.use(apiLimiter);

// ==================== END SECURITY MIDDLEWARE ====================

// Request logging middleware (simple)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Swagger API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Student Management API Docs'
}));

// Routes
app.use('/health', healthRoutes);

// Apply stricter rate limiting to student API write operations
app.use('/api/students', strictLimiter, studentRoutes);

// 404 handler - must be after all routes
app.use(notFoundHandler);

// Global error handler - must be last
app.use(errorHandler);

module.exports = app;

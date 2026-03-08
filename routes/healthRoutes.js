const express = require('express');
const router = express.Router();
const { healthCheck } = require('../controllers/healthController');

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     description: Check server and database connection status
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Server is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Server is healthy
 *                 data:
 *                   type: object
 *                   properties:
 *                     status:
 *                       type: string
 *                       example: OK
 *                     timestamp:
 *                       type: string
 *                       format: date-time
 *                     uptime:
 *                       type: number
 *                       example: 123.456
 *                     environment:
 *                       type: string
 *                       example: development
 *                     database:
 *                       type: object
 *                       properties:
 *                         status:
 *                           type: string
 *                           example: connected
 *                         name:
 *                           type: string
 *                           example: student_management
 *                     server:
 *                       type: object
 *                       properties:
 *                         nodeVersion:
 *                           type: string
 *                           example: v22.12.0
 *                         platform:
 *                           type: string
 *                           example: win32
 */
router.get('/', healthCheck);

module.exports = router;

const express = require('express');
const { controller } = require('../controller');
const authMiddleware = require('../middleware/auth.middleware');
const authorize = require('../middleware/authorize.middleware');

const router = express.Router();

router.post('/university', authMiddleware, authorize('university'), controller.universityController.createUniversity);
router.get('/university', authMiddleware, controller.universityController.getUniversity);
router.post('/program', authMiddleware, authorize('university'), controller.universityController.createProgram);
router.get('/program', authMiddleware, controller.universityController.getProgram);
// router.post('/login', controller.authController.login);

module.exports = router;
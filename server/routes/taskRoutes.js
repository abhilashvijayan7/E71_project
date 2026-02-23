const express = require('express');
const router = express.Router();
const { getTasks, createTask } = require('../controllers/taskController');

// Map the controller functions to specific routes
router.get('/', getTasks);
router.post('/', createTask);

module.exports = router;
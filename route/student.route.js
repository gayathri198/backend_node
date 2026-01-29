const express = require('express');
const router = express.Router();

const studentController = require('../controller/studentcontroller');
const studentMiddleware = require('../middleware/middleware');

// use middleware correctly
router.get('/', studentMiddleware, studentController.getStudents);
router.post('/add', studentMiddleware, studentController.addStudent);
router.put('/update/:id', studentMiddleware, studentController.updateStudent);
router.delete('/delete/:id', studentMiddleware, studentController.deleteStudent);

module.exports = router;
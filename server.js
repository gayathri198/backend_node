const express = require('express');
const app = express();

app.use(express.json()); // MUST be before routes

const studentRoutes = require('./route/student.route');

app.use('/api/student', studentRoutes);

app.listen(5000, () => {
  console.log('server running at http://localhost:5000');
});

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const courseRoutes = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/courses', courseRoutes);

app.post('/enroll', (req, res, next) => {
  req.url = '/enroll';
  courseRoutes(req, res, next);
});

app.listen(PORT, () => {
  console.log(`Server chal raha hai: http://localhost:${PORT}`);
});
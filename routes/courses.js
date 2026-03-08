const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');
const validateEnrollment = require('../middleware/validateEnrollment');


router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('courses').select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST /enroll
router.post('/enroll', validateEnrollment, async (req, res) => {
  const { student_name, course_id } = req.body;
  const { data, error } = await supabase
    .from('enrollments')
    .insert([{ student_name, course_id }])
    .select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({ message: 'Enrolled!', enrollment: data[0] });
});

// GET /courses/:id/enrollments
router.get('/:id/enrollments', async (req, res) => {
  const { data, error } = await supabase
    .from('enrollments')
    .select('student_name, course_id')
    .eq('course_id', req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

module.exports = router;
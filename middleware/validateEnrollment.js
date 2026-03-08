const validateEnrollment = (req, res, next) => {
  const { student_name, course_id } = req.body;

  if (!student_name) {
    return res.status(400).json({ error: 'student_name chahiye' });
  }
  if (!course_id) {
    return res.status(400).json({ error: 'course_id chahiye' });
  }

  next();
};

module.exports = validateEnrollment;
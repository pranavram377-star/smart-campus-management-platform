const router = require('express').Router();
const db = require('../db');
const { auth, allow } = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const params = [];
  let sql = `SELECT a.*, u.name AS student_name
             FROM attendance a JOIN users u ON a.student_id=u.id`;
  if (req.user.role === 'student') {
    sql += ' WHERE a.student_id=?';
    params.push(req.user.id);
  }
  sql += ' ORDER BY a.attendance_date DESC';
  const [rows] = await db.execute(sql, params);
  res.json(rows);
});

router.post('/', auth, allow('faculty','admin'), async (req, res) => {
  const { student_id, subject, attendance_date, status } = req.body;
  if (!student_id || !subject || !attendance_date || !status)
    return res.status(400).json({ message: 'All attendance fields are required' });
  const [result] = await db.execute(
    'INSERT INTO attendance (student_id,subject,attendance_date,status) VALUES (?,?,?,?)',
    [student_id, subject, attendance_date, status]
  );
  res.status(201).json({ id: result.insertId });
});

module.exports = router;

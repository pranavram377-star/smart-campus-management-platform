const router = require('express').Router();
const db = require('../db');
const { auth, allow } = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const [rows] = await db.query(`
    SELECT a.*, u.name AS faculty_name
    FROM assignments a LEFT JOIN users u ON a.faculty_id=u.id
    ORDER BY a.due_date ASC
  `);
  res.json(rows);
});

router.post('/', auth, allow('faculty','admin'), async (req, res) => {
  const { title, description, subject, due_date } = req.body;
  if (!title || !subject || !due_date)
    return res.status(400).json({ message: 'Title, subject and due date are required' });
  const [result] = await db.execute(
    'INSERT INTO assignments (title,description,subject,due_date,faculty_id) VALUES (?,?,?,?,?)',
    [title, description || '', subject, due_date, req.user.id]
  );
  res.status(201).json({ id: result.insertId });
});

module.exports = router;

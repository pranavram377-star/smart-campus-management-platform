const router = require('express').Router();
const db = require('../db');
const { auth, allow } = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const [rows] = await db.query(`
    SELECT a.*, u.name AS creator_name
    FROM announcements a LEFT JOIN users u ON a.created_by=u.id
    ORDER BY a.created_at DESC
  `);
  res.json(rows);
});

router.post('/', auth, allow('faculty','admin'), async (req, res) => {
  const { title, message, audience='all' } = req.body;
  if (!title || !message) return res.status(400).json({ message: 'Title and message are required' });
  const [result] = await db.execute(
    'INSERT INTO announcements (title,message,audience,created_by) VALUES (?,?,?,?)',
    [title, message, audience, req.user.id]
  );
  res.status(201).json({ id: result.insertId });
});

module.exports = router;

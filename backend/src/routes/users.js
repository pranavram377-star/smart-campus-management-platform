const router = require('express').Router();
const db = require('../db');
const { auth, allow } = require('../middleware/auth');

router.get('/', auth, allow('admin'), async (req, res) => {
  const [rows] = await db.query(
    'SELECT id,name,email,role,department,created_at FROM users ORDER BY created_at DESC'
  );
  res.json(rows);
});

module.exports = router;

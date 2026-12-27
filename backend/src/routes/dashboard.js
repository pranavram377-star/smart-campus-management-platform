const router = require('express').Router();
const db = require('../db');
const { auth } = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const [[users]] = await db.query('SELECT COUNT(*) AS count FROM users');
  const [[attendance]] = await db.query("SELECT COUNT(*) AS count FROM attendance WHERE status='present'");
  const [[assignments]] = await db.query('SELECT COUNT(*) AS count FROM assignments');
  const [[announcements]] = await db.query('SELECT COUNT(*) AS count FROM announcements');
  res.json({


    
    users: users.count,
    presentAttendance: attendance.count,
    assignments: assignments.count,
    announcements: announcements.count
  });
});

module.exports = router;

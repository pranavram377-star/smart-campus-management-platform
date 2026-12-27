require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');

(async () => {
  try {
    const accounts = [
      ['Admin User','admin@campus.local','Admin@123','admin','Administration'],
      ['Faculty User','faculty@campus.local','Faculty@123','faculty','Computer Science'],
      ['Student User','student@campus.local','Student@123','student','Computer Science']
    ];

    for (const [name,email,password,role,department] of accounts) {
      const hash = await bcrypt.hash(password, 10);
      await db.execute(
        `INSERT INTO users (name,email,password_hash,role,department)
         VALUES (?,?,?,?,?)
         ON DUPLICATE KEY UPDATE name=VALUES(name), password_hash=VALUES(password_hash), role=VALUES(role)`,
        [name,email,hash,role,department]
      );
    }

    const [[student]] = await db.execute("SELECT id FROM users WHERE email='student@campus.local'");
    const [[faculty]] = await db.execute("SELECT id FROM users WHERE email='faculty@campus.local'");

    await db.execute(
      "INSERT INTO attendance (student_id,subject,attendance_date,status) VALUES (?,?,CURDATE(),'present')",
      [student.id,'Database Management Systems']
    );
    await db.execute(
      "INSERT INTO assignments (title,description,subject,due_date,faculty_id) VALUES (?,?,?,DATE_ADD(CURDATE(),INTERVAL 7 DAY),?)",
      ['SQL Optimization','Submit query optimization exercises.','DBMS',faculty.id]
    );
    await db.execute(
      "INSERT INTO announcements (title,message,audience,created_by) VALUES (?,?,?,?)",
      ['Welcome to Smart Campus','Welcome to the Smart Campus student services platform.','all',faculty.id]
    );

    console.log('Seed completed.');
  } catch (e) {
    console.error(e);
  } finally {
    await db.end();
  }
})();

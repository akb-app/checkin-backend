const db = require("../config/db");

exports.createUser = async (email, passwordHash, emergencyContact) => {
  const res = await db.query(
    `INSERT INTO users (email, password, emergency_contact)
     VALUES ($1,$2,$3) RETURNING id`,
    [email, passwordHash, emergencyContact]
  );
  return res.rows[0];
};

exports.findByEmail = async (email) => {
  const res = await db.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );
  return res.rows[0];
};

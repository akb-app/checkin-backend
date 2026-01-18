const db = require("../config/db");

exports.checkIn = async (req, res) => {
  try {
    await db.query(
      "INSERT INTO checkins (user_id, checkin_time) VALUES ($1, NOW())",
      [req.user.userId]
    );

    res.json({ message: "Check-in recorded" });
  } catch (err) {
    console.error("CHECKIN ERROR:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

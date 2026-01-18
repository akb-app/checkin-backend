const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const ctrl = require("../controllers/checkin.controller");

router.post("/checkin", auth, ctrl.checkIn);

module.exports = router;

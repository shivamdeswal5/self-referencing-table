const express = require("express");
const router = express.Router();

const staffController = require("../controllers/staff.controller");

router.post("/", staffController.createStaff);
router.post("/assign", staffController.assignStaffToService);
router.get("/:id", staffController.getStaffWithServices);

module.exports = router;

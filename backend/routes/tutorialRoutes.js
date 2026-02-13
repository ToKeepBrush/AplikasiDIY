const express = require("express");
const router = express.Router();
const { getAll, getById } = require("../controllers/tutorialController");

router.get("/", getAll);
router.get("/:id", getById);

module.exports = router;

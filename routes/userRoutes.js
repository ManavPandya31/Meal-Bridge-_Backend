const express = require("express");
const { registerUser, getUsers, loginUser, unapproved, approved, remove, unapprove } = require("../controllers/User.js");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/unapproved", unapproved);
router.put("/unapprove/:id", unapprove)
router.put("/approved/:id", approved);
router.get("/get", getUsers);
router.delete("/remove/:id", remove);

module.exports = router;
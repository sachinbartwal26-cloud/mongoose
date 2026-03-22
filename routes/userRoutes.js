const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const verifyToken = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

router.post("/register", userController.register);
router.post("/login", userController.login);

router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Protected profile",
    user: req.user  
  }); 
});

router.post("/create", verifyToken, userController.createUser);
router.get("/fetch", verifyToken, userController.fetchUsers);
router.get("/fetch/:id", verifyToken, userController.fetchUserById);
router.put("/update/:id", verifyToken, authorizeRole("admin"), userController.updateUser);

module.exports = router;

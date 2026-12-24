import { Router } from "express";
import { register, login, logout, me } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { profilePictureUpload } from "../middleware/profileUpload.js";
const router = Router();

router.post("/register", profilePictureUpload, register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, me);

export default router;

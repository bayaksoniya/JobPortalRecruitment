import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { profilePictureUpload } from "../middleware/profileUpload.js";
import { updateProfile, updateProfilePicture, removeOwnAccount } from "../controllers/profileController.js";

const router = Router();
router.use(protect);
router.put("/", updateProfile);
router.put("/picture", profilePictureUpload, updateProfilePicture);
router.delete("/", removeOwnAccount);

export default router;

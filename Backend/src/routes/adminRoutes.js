import { Router } from "express";
import {
  getAdminStats,
  getUsers,
  changeUserStatus,
  removeUser,
} from "../controllers/adminControllers.js";
import { getAllJobsForAdmin } from "../controllers/jobsControllers.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
const router = Router();

router.use(protect, restrictTo("admin"));

router.get("/stats", getAdminStats);
router.get("/jobs", getAllJobsForAdmin);
router.get("/users", getUsers);
router.patch("/users/:id/status", changeUserStatus);
router.delete("/users/:id", removeUser);

export default router;

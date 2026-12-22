import { Router } from "express";
import {
  getAdminStats,
  getUsers,
  changeUserStatus,
  removeUser,
} from "../controllers/adminControllers.js";
import { createJobForAdmin, getAllJobsForAdmin, getCompaniesForAdmin, updateJob, deleteJob } from "../controllers/jobsControllers.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
const router = Router();

router.use(protect, restrictTo("admin"));

router.get("/stats", getAdminStats);
router.get("/jobs", getAllJobsForAdmin);
router.post("/jobs", createJobForAdmin);
router.put("/jobs/:id", updateJob);
router.delete("/jobs/:id", deleteJob);
router.get("/companies", getCompaniesForAdmin);
router.get("/users", getUsers);
router.patch("/users/:id/status", changeUserStatus);
router.delete("/users/:id", removeUser);

export default router;

import { Router } from "express";
import {
  getJobs,
  getJobById,
  getMyJobs,
  createJob,
  updateJob,
  deleteJob,
} from "../controllers/jobsControllers.js";
import { applyToJob } from "../controllers/applicationsControllers.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
const router = Router();

router.get("/", getJobs);
router.get("/mine", protect, restrictTo("employer"), getMyJobs);
router.get("/:id", getJobById);
router.post("/", protect, restrictTo("employer"), createJob);
router.put("/:id", protect, restrictTo("employer", "admin"), updateJob);
router.delete("/:id", protect, restrictTo("employer", "admin"), deleteJob);
router.post("/:id/apply", protect, restrictTo("job_seeker"), applyToJob);

export default router;

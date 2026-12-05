import { Router } from "express";
import {
  getMyApplications,
  getEmployerApplications,
  changeApplicationStatus,
} from "../controllers/applicationsControllers.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
const router = Router();

router.get("/mine", protect, restrictTo("job_seeker"), getMyApplications);
router.get("/employer", protect, restrictTo("employer"), getEmployerApplications);
router.patch(
  "/:id/status",
  protect,
  restrictTo("employer"),
  changeApplicationStatus,
);

export default router;

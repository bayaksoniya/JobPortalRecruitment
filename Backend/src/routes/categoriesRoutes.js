import { Router } from "express";
import {
  getCategories,
  addCategory,
  removeCategory,
} from "../controllers/categoriesControllers.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
const router = Router();

router.get("/", getCategories);
router.post("/", protect, restrictTo("admin"), addCategory);
router.delete("/:id", protect, restrictTo("admin"), removeCategory);

export default router;

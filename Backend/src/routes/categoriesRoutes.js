import { Router } from "express";
import {
  getCategories,
  addCategory,
  editCategory,
  removeCategory,
} from "../controllers/categoriesControllers.js";
import { protect, restrictTo } from "../middleware/authMiddleware.js";
const router = Router();

router.get("/", getCategories);
router.post("/", protect, restrictTo("admin"), addCategory);
router.put("/:id", protect, restrictTo("admin"), editCategory);
router.delete("/:id", protect, restrictTo("admin"), removeCategory);

export default router;

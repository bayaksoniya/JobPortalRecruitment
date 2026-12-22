import { AppError } from "../utils/AppError.js";
import { parseId, validateCategory } from "../utils/validator.js";
import {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../models/categoryModel.js";

export async function getCategories(req, res) {
  const categories = await listCategories();
  res.json({ count: categories.length, categories });
}

export async function addCategory(req, res) {
  const error = validateCategory(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const description = req.body.description?.trim() || null;
  const category = await createCategory(req.body.name.trim(), description);
  res.status(201).json({ message: "Category created", category });
}

export async function removeCategory(req, res) {
  const id = parseId(req.params.id);
  const deleted = await deleteCategory(id);
  if (!deleted) {
    throw new AppError("Category not found", 404);
  }
  res.json({ message: "Category deleted" });
}

export async function editCategory(req, res) {
  const id = parseId(req.params.id);
  const error = validateCategory(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const description = req.body.description?.trim() || null;
  const category = await updateCategory(id, req.body.name.trim(), description);
  if (!category) {
    throw new AppError("Category not found", 404);
  }
  res.json({ message: "Category updated", category });
}

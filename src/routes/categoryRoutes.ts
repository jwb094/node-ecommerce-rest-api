import Router from "express";
import { createCategory, getCategories, getCategoryById,deleteCategoryController } from "../controllers/categoryController.js";
const router = Router();

router.post('/',createCategory);

router.get('/',getCategories);

router.get('/:id',getCategoryById);

// router.put('/:id',updateCategory);

router.delete('/:id',deleteCategoryController);




export default router;
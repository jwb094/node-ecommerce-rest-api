import Router from "express";
import { createCategory, getCategories, getCategoryById,deleteCategoryController,updateCategory } from "../controllers/category.js";
const router = Router();

router.post('/',createCategory);

router.get('/',getCategories);

router.get('/:id',getCategoryById);

 router.put('/:id',updateCategory);

router.delete('/:id',deleteCategoryController);




export default router;
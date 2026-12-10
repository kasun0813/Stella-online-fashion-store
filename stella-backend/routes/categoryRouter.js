
import express from "express";
import { createCategory, deleteCategory, getCategories, getCategoryById, updateCategory } from "../controller/categoryController.js";


const categoryRouter = express.Router();

categoryRouter.post("/", createCategory);

categoryRouter.get("/", getCategories);

categoryRouter.get("/:categoryId", getCategoryById);

categoryRouter.put("/:categoryId", updateCategory);

categoryRouter.delete("/:categoryId", deleteCategory);

export default categoryRouter;


import Category from "../models/category.js";
import Product from "../models/product.js";

export function isAdmin(req){
    if(req.user == null){
        return false;
    }
    if(req.user.role != "admin"){
        return false;
    }
    return true;
}

export async function createCategory(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            message: "You are not authorized to create a category"
        });
        return;
    }

    try{
        const categoryData = req.body;

        const category = new Category({
            name: categoryData.name,
            attributes: categoryData.attributes || []
        });

        await category.save();

        res.status(201).json({
            message: "Category created successfully",
            data: category
        });
    }
    catch(error){
        if(error.code === 11000){
            res.status(409).json({
                message: "Category already exists"
            });
            return;
        }

        res.status(500).json({
            message: "Error creating category",
            error: error.message
        });
    }
}

export async function getCategories(req,res){
    try{
        const categories = await Category.find();

        res.json(categories);
    }
    catch(error){
        res.status(500).json({
            message: "Error fetching categories",
            error: error.message
        });
    }
}

export async function getCategoryById(req,res){
    try{
        const categoryId = req.params.categoryId;

        const category = await Category.findById(categoryId);

        if(category == null){
            res.status(404).json({
                message: "Category not found"
            });
            return;
        }

        res.json(category);
    }
    catch(error){
        res.status(500).json({
            message: "Error fetching category",
            error: error.message
        });
    }
}

export async function updateCategory(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            message: "You are not authorized to update a category"
        });
        return;
    }

    try{
        const categoryId = req.params.categoryId;
        const categoryData = req.body;

        const category = await Category.findByIdAndUpdate(
            categoryId,
            {
                name: categoryData.name,
                attributes: categoryData.attributes || []
            },
            {
                new: true,
                runValidators: true
            }
        );

        if(category == null){
            res.status(404).json({
                message: "Category not found"
            });
            return;
        }

        res.json({
            message: "Category updated successfully",
            data: category
        });
    }
    catch(error){
        if(error.code === 11000){
            res.status(409).json({
                message: "Category already exists"
            });
            return;
        }

        res.status(500).json({
            message: "Error updating category",
            error: error.message
        });
    }
}

export async function deleteCategory(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            message: "You are not authorized to delete a category"
        });
        return;
    }

    try{
        const categoryId = req.params.categoryId;

        const category = await Category.findById(categoryId);

        if(category == null){
            res.status(404).json({
                message: "Category not found"
            });
            return;
        }

        const product = await Product.findOne({
            category: categoryId
        });

        if(product != null){
            res.status(400).json({
                message: "Cannot delete category because products use it"
            });
            return;
        }

        await Category.deleteOne({
            _id: categoryId
        });

        res.json({
            message: "Category deleted successfully"
        });
    }
    catch(error){
        res.status(500).json({
            message: "Error deleting category",
            error: error.message
        });
    }
}

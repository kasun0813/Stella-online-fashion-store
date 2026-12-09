import e from "express";
import Product from "../models/product.js";

export function isAdmin(req){
    if(req.user == null){
        return false;
    }
    if(req.user.role!="admin"){
        return false;
    }
    return true;
}


export async function createProduct(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            message: "You are not authorized to create a product"
        })
        return;
    }

    try{
        const productData = req.body;

        const product = new Product(productData)

        await product.save()

        res.json({
            message: "Product created successfully",
            data: product
        })
    }
    catch(error){
        res.status(500).json({
            message: "Error creating product",
            error: error.message
        })
    }
}

export async function getProducts(req,res){
    try{
        const products = await Product.find()
        res.json(products);
    }catch(error){
        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        })
    } 
} 

export async function deleteProduct(req,res){
    if(!isAdmin(req)){
         res.status(403).json({
            message: "You are not authorized to delete a product"
         })
         return;
    }
    try{
        const productId = req.params.productId;
        if(productId == null){
            res.status(400).json({
                message: "Product ID is required"
            })
            return;
        }
        await Product.deleteOne(
            {
                productID: productId
            }
        )
        res.json({
            message: "Product deleted successfully"
        })
    } catch(error){
        res.status(500).json({
            message: "Error deleting product",
            error: error.message
        })
    }
}

export async function updateProduct(req,res){
    try{
        const productID = req.params.productId;
        if(productID == null){
            res.status(400).json({
                message: "Product ID is required"
            })
            return;
        }           
        const productData = req.body;
        await Product.updateOne(
            {
                productID: productID
            },
               productData
        )
        res.json({
            message: "Product updated successfully"
        })
    }catch(error){
        res.status(500).json({
            message: "Error updating product",
            error: error.message
        })
    }   
} 

export async function getProductById(req,res){
    try{
        const productId = req.params.productId;
        if(productId == null){
            res.status(400).json({
                message: "Product ID is required"
            })
            return;
        }              
        const product = await Product.findOne(
            {
                productID: productId
            }
        )
        if(product == null){
            res.status(404).json({
                    message: "Product not found"
                })
                return;
            }
            if(product == null){
                res.status(404).json({
                    message: "Product not found"
                })
                return;
            }
            res.json(product)
        }catch(error){
        res.status(500).json({
            message: "Error fetching product",
            error: error.message
        })
    }
}
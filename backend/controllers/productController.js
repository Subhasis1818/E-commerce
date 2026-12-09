const productModel=require("../models/productModel");
const cloudinary=require("../config/cloudinary");
const getProducts=async(req,res)=>{
    try{
        const products=await productModel.find();
        return res.status(200).json(products);
    }
    catch(err){
        return res.status(500).json({message:err.message});
    }
}
const getProductById=async(req,res)=>{
    try{
        const product=await productModel.findById(req.params.id);
        if(!product){
            return res.status(404).json({message:"Product not found"});
        }
        return res.status(200).json(product);
    }
    catch(err){
        return res.status(500).json({message:err.message});
    }
}

const createProduct=async(req,res)=>{
    const {name,description,price,category,stock}=req.body;
    let imageUrls=""
    if(req.file){
        const result=await cloudinary.uploader.upload(req.file.path);
        imageUrls=result.secure_url;
    }
    try{
        const product=await productModel.create({
            name,
            description,
            price,
            category,
            stock,
            imageUrls
        });
        return res.status(201).json(product);
    }
    catch(err){
        return res.status(500).json({message:err.message});
    }
}

const updateProduct=async(req,res)=>{
    const {name,description,price,category,stock}=req.body;
    const imageUrls=""
    if(req.file){
        const result=await cloudinary.uploader.upload(req.file.path);
        imageUrls=result.secure_url;
    }
    try{
        const product=await productModel.findByIdAndUpdate(req.params.id,{
            name,
            description,
            price,
            category,
            stock,
            imageUrls
        },{new:true});
        if(!product){
            return res.status(404).json({message:"Product not found"});
        }
        return res.status(200).json(product);
    }
    catch(err){
        return res.status(500).json({message:err.message});
    }
}

const deleteProduct=async(req,res)=>{
    try{
        const product=await productModel.findByIdAndDelete(req.params.id);
        if(!product){
            return res.status(404).json({message:"Product not found"});
        }
        return res.status(200).json({message:"Product deleted successfully"});
    }
    catch(err){
        return res.status(500).json({message:err.message});
    }

}
module.exports={getProducts,getProductById,createProduct,updateProduct,deleteProduct}
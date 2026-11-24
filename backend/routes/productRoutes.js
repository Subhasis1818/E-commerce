const express=require("express");
const {protect}=require("../middlewares/auth.middleware");
const {admin}=require("../middlewares/admin.middleware");
const {createProduct,getProducts,getProductById,updateProduct,deleteProduct}=require("../controllers/productController");
const router=express.Router();
const multer=require("multer");
const upload=multer({dest:"uploads/"});

const {getProducts}=require("../controllers/productController");
router.route("/").get(getProducts).post(protect,admin,upload.single("image"),createProduct);
router.route("/:id").get(getProductById).put(protect,admin,upload.single("image"),updateProduct).delete(protect,admin,deleteProduct);
module.exports=router;
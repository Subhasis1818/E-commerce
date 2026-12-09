const express=require("express");
const {protect}=require("../middlewares/auth.middleware");
const admin=require("../middlewares/admin.middleware");
const router=express.Router();
const {getAdminStats} =require("../controllers/analyticsController")
router.post("/",protect,admin,getAdminStats);


module.exports=router;
const {Router}=require("express");
const router=Router();
const {registerUser,loginUser,getUser}=require("../controllers/authController");
const {protect}=require("../middlewares/auth.middleware");
const admin=require("../middlewares/admin.middleware");
router.post("/register",registerUser);
router.post("/login",loginUser);
router.get("/user",protect,admin,getUser);
module.exports=router
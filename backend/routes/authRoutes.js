const {Router}=require("express");
const router=Router();
const {registerUser,loginUser,logoutUser}=require("../controllers/authController");
router.post("/register",registerUser);
router.post("/login",loginUser);
router.post("/user",logoutUser)
module.exports=router
const express=require("express");
const {protect}=require("../middlewares/auth.middleware");
const admin=require("../middlewares/admin.middleware");
const {createOrder,getOrders,getOrderById,updateOrder,deleteOrder,myOrders}=require("../controllers/orderController");
const router=express.Router();

router.route("/").get(protect,admin,getOrders).post(protect,createOrder);
router.route("/:id/status").put(protect,admin,updateOrder);
router.route("/myorders").get(protect,myOrders);
module.exports=router;
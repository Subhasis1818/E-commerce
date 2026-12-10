const Order = require("../models/Order");
const sendEmail = require("../utils/sendEmail");

const createOrder = async (req, res) => {
    const { items, totalAmount, address, paymentId } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "Order items are required" });
    }

    try {
        const order = await Order.create({
            user: req.user._id,
            items,
            totalAmount,
            address,
            paymentId
        });

        await sendEmail(
            req.user.email,
            "Order Confirmation",
            `Your order has been placed successfully. Your order id is ${order._id}`
        );

        return res.status(201).json(order);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate("user", "name email")
            .populate("items.productId", "name price imageUrls category")
            .sort({ createdAt: -1, _id: -1 });
        return res.status(200).json(orders);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};
const myOrders=async (req,res)=>{
    try{
        const orders=await Order.find({user:req.user._id});
        return res.status(200).json(orders);
    }
    catch(err){
        console.log(err);
    }
}

const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        if (req.user.role !== "admin" && order.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized to view this order" });
        }
        return res.status(200).json(order);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        )
            .populate("user", "name email")
            .populate("items.productId", "name price imageUrls category");
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        return res.status(200).json(order);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        return res.status(200).json({ message: "Order deleted successfully" });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

module.exports = { createOrder, getOrders,myOrders, getOrderById, updateOrder, deleteOrder };

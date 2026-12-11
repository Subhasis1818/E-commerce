const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/productModel");
const sendEmail = require("../utils/sendEmail");

const attachProductSnapshots = async (orders) => {
    const orderDocs = Array.isArray(orders) ? orders : [orders];
    const missingIds = new Set();

    for (const order of orderDocs) {
        for (const item of order.items || []) {
            if (!item.name && mongoose.Types.ObjectId.isValid(item.productId)) {
                missingIds.add(String(item.productId));
            }
        }
    }

    if (missingIds.size === 0) {
        return orders;
    }

    const products = await Product.find({ _id: { $in: [...missingIds] } }).select(
        "name price imageUrls category"
    );
    const productMap = new Map(products.map((p) => [String(p._id), p]));

    for (const order of orderDocs) {
        for (const item of order.items || []) {
            if (!item.name) {
                const matched = productMap.get(String(item.productId));
                if (matched) {
                    item.name = matched.name;
                    item.image = item.image || matched.imageUrls;
                    item.category = item.category || matched.category;
                }
            }
        }
    }

    return orders;
};

const createOrder = async (req, res) => {
    const { items, totalAmount, address, paymentId } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ message: "Order items are required" });
    }

    if (
        !address ||
        !address.fullName?.trim() ||
        !address.street?.trim() ||
        !address.city?.trim() ||
        !address.postalCode?.trim() ||
        !address.country?.trim()
    ) {
        return res.status(400).json({ message: "Complete shipping address is required" });
    }

    try {
        const normalizedItems = items.map((item) => ({
            productId: String(item.productId ?? item.id ?? item._id),
            name: item.name || item.title || "",
            image: item.image || item.thumbnail || item.imageUrls || "",
            category: item.category || "",
            quantity: Number(item.quantity),
            price: Number(item.price),
        }));

        const order = await Order.create({
            user: req.user._id,
            items: normalizedItems,
            totalAmount: Number(totalAmount),
            address: {
                fullName: address.fullName.trim(),
                street: address.street.trim(),
                city: address.city.trim(),
                postalCode: address.postalCode.trim(),
                country: address.country.trim(),
            },
            paymentId,
        });

        try {
            await sendEmail(
                req.user.email,
                "Order Confirmation",
                `Your order has been placed successfully. Your order id is ${order._id}`
            );
        } catch (emailErr) {
            console.error("Order confirmation email failed:", emailErr.message);
        }

        return res.status(201).json(order);
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate("user", "name email")
            .sort({ createdAt: -1, _id: -1 })
            .lean();
        await attachProductSnapshots(orders);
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
            .lean();
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        await attachProductSnapshots(order);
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

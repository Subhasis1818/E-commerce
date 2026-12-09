require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/productModel");

const defaultProducts = [
    {
        name: "Classic Cotton T-Shirt",
        description: "A comfortable everyday T-shirt made from soft cotton.",
        price: 19.99,
        category: "Clothing",
        imageUrls: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
        stock: 50
    },
    {
        name: "Wireless Bluetooth Headphones",
        description: "Over-ear wireless headphones with clear sound and a comfortable fit.",
        price: 79.99,
        category: "Electronics",
        imageUrls: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        stock: 25
    },
    {
        name: "Stainless Steel Water Bottle",
        description: "Reusable insulated bottle for keeping drinks hot or cold.",
        price: 24.99,
        category: "Home",
        imageUrls: "https://images.unsplash.com/photo-1602143407151-7111542de6e8",
        stock: 40
    },
    {
        name: "Everyday Canvas Backpack",
        description: "A lightweight backpack with a roomy main compartment and front pocket.",
        price: 44.99,
        category: "Accessories",
        imageUrls: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
        stock: 18
    },
    {
        name: "Ceramic Coffee Mug",
        description: "A durable ceramic mug for your favorite hot drinks.",
        price: 14.99,
        category: "Home",
        imageUrls: "https://images.unsplash.com/photo-1514228742587-6b1558fcca4d",
        stock: 35
    },
    {
        name: "Classic Running Sneakers",
        description: "Lightweight sneakers designed for comfortable everyday movement.",
        price: 89.99,
        category: "Footwear",
        imageUrls: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        stock: 20
    }
];

const seedProducts = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not set");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const productCount = await Product.countDocuments();
    if (productCount > 0) {
        console.log(`Seed skipped: ${productCount} product(s) already exist.`);
        return;
    }

    await Product.insertMany(defaultProducts);
    console.log(`Seeded ${defaultProducts.length} default products.`);
};

seedProducts()
    .catch((error) => {
        console.error("Product seeding failed:", error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
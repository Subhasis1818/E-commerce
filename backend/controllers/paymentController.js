const Razorpay = require("razorpay");
const crypto = require("crypto");
require("dotenv").config();

const createOrder = async (req, res) => {
    const { amount, currency = "INR" } = req.body;
    const amountInRupees = Number(amount);
    const amountInPaise = Math.round(amountInRupees * 100);

    if (
        amount === undefined ||
        amount === null ||
        amount === "" ||
        !Number.isFinite(amountInRupees) ||
        amountInRupees <= 0 ||
        amountInPaise <= 0 ||
        !Number.isSafeInteger(amountInPaise)
    ) {
        return res.status(400).json({ message: "A valid positive amount is required" });
    }

    if (typeof currency !== "string" || !/^[A-Za-z]{3}$/.test(currency)) {
        return res.status(400).json({ message: "A valid three-letter currency code is required" });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
        return res.status(500).json({ message: "Payment provider is not configured" });
    }

    try {
        const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
        const order = await razorpay.orders.create({
            amount: amountInPaise,
            currency: currency.toUpperCase(),
            receipt: crypto.randomBytes(10).toString("hex")
        });

        return res.status(201).json(order);
    } catch (err) {
        console.error("Failed to create Razorpay order:", err);
        return res.status(502).json({ message: "Unable to create payment order" });
    }
};

const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (
        typeof razorpay_order_id !== "string" ||
        !razorpay_order_id ||
        typeof razorpay_payment_id !== "string" ||
        !razorpay_payment_id ||
        typeof razorpay_signature !== "string" ||
        !/^[a-fA-F0-9]{64}$/.test(razorpay_signature)
    ) {
        return res.status(400).json({ message: "Invalid payment verification details" });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
        return res.status(500).json({ message: "Payment provider is not configured" });
    }

    const expectedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest();
    const receivedSignature = Buffer.from(razorpay_signature, "hex");

    if (
        receivedSignature.length !== expectedSignature.length ||
        !crypto.timingSafeEqual(receivedSignature, expectedSignature)
    ) {
        return res.status(400).json({ verified: false, message: "Payment signature is invalid" });
    }

    return res.status(200).json({ verified: true, paymentId: razorpay_payment_id });
};

module.exports = { createOrder, verifyPayment };

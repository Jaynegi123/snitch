import mongoose from "mongoose";
import priceSchema from "./pricemodel.js";

const paymentschema = new mongoose.Schema({
  status: {
    type: String,
    enum: ["pending", "paid", "failed"],
    default: "pending",
  },
  price: {
    type: priceSchema,
    required: true,
  },
  razorpay: {
    orderId: String,
    paymentId: String,
    signature: String,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  orderItem: [
    {
      title: String,
      productId: mongoose.Schema.Types.ObjectId,
      varientId: mongoose.Schema.Types.ObjectId,
      quantity: Number,
      description: String,
      images: [{ url: String }],
      price: priceSchema,
    },
  ],
});

const paymentmodel = mongoose.model("payment", paymentschema);

export default paymentmodel;

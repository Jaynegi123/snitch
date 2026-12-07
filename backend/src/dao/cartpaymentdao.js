import mongoose from "mongoose";
import cartmodel from "../models/cartmodel.js";

export async function cartpayment(userId) {
  let cart = await cartmodel.aggregate([
    {
      $match: {
        user: new mongoose.Types.ObjectId(userId),
      },
    },
    { $unwind: { path: "$items" } },
    {
      $lookup: {
        from: "products",
        localField: "items.product",
        foreignField: "_id",
        as: "items.product",
      },
    },
    { $unwind: { path: "$items.product" } },
    { $unwind: { path: "$items.product.varient" } },
    {
      $match: {
        $expr: {
          $eq: ["$items.varient", "$items.product.varient._id"],
        },
      },
    },
    {
      $addFields: {
        itemsprice: {
          price: {
            $multiply: [
              "$items.quantity",
              "$items.product.varient.price.amount",
            ],
          },
          currency: "$items.product.varient.price.currency",
        },
      },
    },
    {
      $group: {
        _id: "$_id",
        totalprice: { $sum: "$itemsprice.price" },
        currency: { $first: "$itemsprice.currency" },
        items: { $push: "$items" },
      },
    },
  ]);

  // aggregate returns an array; take first result
  return cart[0] || null;
}

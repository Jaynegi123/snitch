import cartmodel from "../models/cartmodel.js";
import productmodel from "../models/productmodel.js";
import { stockofvarient } from "../dao/productdao.js";
import createorder from "../services/paymentservice.js";
import { cartpayment } from "../dao/cartpaymentdao.js"
import paymentmodel from "../models/paymentmodel.js"
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";

// export async function Addtocart(req, res) {
//     try {
//         const { productId, varientId } = req.params;
//         const quantity = Number(req.body.quantity ? ? 1);

//         if (!Number.isInteger(quantity) || quantity < 1) {
//             return res.status(400).json({
//                 message: "quantity must be a whole number of 1 or more",
//                 success: false,
//             });
//         }

//         const product = await productmodel.findOne({
//             _id: productId,
//             "varient._id": varientId,
//         });
//         if (!product) {
//             return res.status(404).json({
//                 message: "product not found",
//                 success: false,
//             });
//         }

//         const stock = await stockofvarient(productId, varientId);

//         const cart =
//             (await cartmodel.findOne({ user: req.user._id })) ||
//             (await cartmodel.create({ user: req.user._id }));

//         // the cart item for this product + variant (or undefined if not in cart)
//         const cartItem = cart.items.find(
//             (item) =>
//             item.product.toString() === productId &&
//             item.varient ? .toString() === varientId
//         );

//         const quantityInCart = cartItem ? cartItem.quantity : 0;

//         if (quantityInCart + quantity > stock) {
//             return res.status(400).json({
//                 message: `only ${stock} items are left in stock and you have ${quantityInCart} in your cart`,
//                 success: false,
//             });
//         }

//         if (cartItem) {
//             cartItem.quantity += quantity;
//         } else {
//             cart.items.push({
//                 product: productId,
//                 varient: varientId,
//                 quantity,
//                 price: product.price,
//             });
//         }

//         await cart.save();

//         return res.status(200).json({
//             message: cartItem ?
//                 "cart updated successfully" : "product added to cart successfully",
//             success: true,
//         });
//     } catch (error) {
//         return res.status(500).json({
//             message: error.message,
//             success: false,
//         });
//     }
// }
export async function Addtocart(req, res) {
    try {
        const { productId, varientId } = req.params;
        const quantity = Number(req.body.quantity ?? 1);

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "quantity must be a whole number of 1 or more",
                success: false,
            });
        }

        const product = await productmodel.findOne({
            _id: productId,
            "varient._id": varientId,
        });
        if (!product) {
            return res.status(404).json({
                message: "product not found",
                success: false,
            });
        }

        // the selected variant, and its price (falls back to the product price)
        const variant = product.varient.find((v) => v._id.toString() === varientId);

        const price = {
            amount: variant ?.price ?.amount ?? product.price ?.amount,
            currency: variant ?.price ?.currency ?? product.price ?.currency ?? "INR",
        };

        const stock = await stockofvarient(productId, varientId);

        const cart =
            (await cartmodel.findOne({ user: req.user._id })) ||
            (await cartmodel.create({ user: req.user._id }));

        const cartItem = cart.items.find(
            (item) =>
            item.product.toString() === productId &&
            item.varient ?.toString() === varientId,
        );

        const quantityInCart = cartItem ? cartItem.quantity : 0;

        if (quantityInCart + quantity > stock) {
            return res.status(400).json({
                message: `only ${stock} items are left in stock and you have ${quantityInCart} in your cart`,
                success: false,
            });
        }

        if (cartItem) {
            cartItem.quantity += quantity;
        } else {
            cart.items.push({
                product: productId,
                varient: varientId,
                quantity,
                price,
            });
        }

        await cart.save();

        return res.status(200).json({
            message: cartItem ?
                "cart updated successfully" : "product added to cart successfully",
            success: true,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false,
        });
    }
}

export async function getcart(req, res) {
    try {
        const user = req.user;
        let cart = await cartpayment(user._id);

        if (!cart) {
            let userCart = await cartmodel.findOne({ user: user._id });
            if (!userCart) {
                userCart = await cartmodel.create({ user: user._id, items: [] });
            }
            cart = {
                _id: userCart._id,
                items: [],
                totalprice: 0,
                currency: "INR",
            };
        }

        return res.status(200).json({
            message: "cart fetched successfully",
            success: true,
            cart,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false,
        });
    }
}
export async function Incrementcartquantity(req, res) {
    const { productId, varientId } = req.params;

    const product = await productmodel.findOne({
        _id: productId,
        "varient._id": varientId,
    });
    if (!product) {
        return res.status(404).json({
            message: "product or varient not found",
            success: false,
        });
    }
    const cart = await cartmodel.findOne({
        user: req.user._id,
    });
    if (!cart) {
        return res.status(404).json({
            // FIXED: was `.status(404),json`
            message: "cart not found",
            success: false,
        });
    }
    const stock = await stockofvarient(productId, varientId);

    const itemqunatity =
        cart.items.find(
            (items) =>
            items.product.toString() === productId &&
            items.varient ?.toString() === varientId,
        ) ?.quantity || 0; // FIXED: product is now compared with productId

    if (itemqunatity + 1 > stock) {
        return res.status(400).json({
            message: `only ${stock}item left in cart you have ${itemqunatity} in cart `,
            success: false,
        });
    }
    await cartmodel.findOneAndUpdate({
        user: req.user._id,
        "items.product": productId,
        "items.varient": varientId,
    }, { $inc: { "items.$.quantity": 1 } }, { new: true }, );
    return res.status(200).json({
        message: "cart quantity Increment successfully",
        success: true, // FIXED: was `sucess`
    });
}
export async function decreaseQuantity(req, res) {
    try {
        const { productId, varientId } = req.params;

        const product = await productmodel.findOne({
            _id: productId,
            "varient._id": varientId,
        });
        if (!product) {
            return res
                .status(404)
                .json({ message: "product or varient not found", success: false });
        }

        const cart = await cartmodel.findOne({ user: req.user._id });
        if (!cart) {
            return res
                .status(404)
                .json({ message: "cart not found", success: false });
        }

        const cartItem = cart.items.find(
            (i) =>
            i.product.toString() === productId &&
            i.varient ?.toString() === varientId,
        );
        if (!cartItem) {
            return res
                .status(404)
                .json({ message: "item not in cart", success: false });
        }

        const stock = await stockofvarient(productId, varientId);
        const newQuantity = Math.min(cartItem.quantity - 1, stock);

        if (newQuantity <= 0) {
            // remove the item from the cart
            await cartmodel.updateOne({ user: req.user._id }, { $pull: { items: { product: productId, varient: varientId } } }, );
        } else {
            await cartmodel.updateOne({
                user: req.user._id,
                items: { $elemMatch: { product: productId, varient: varientId } },
            }, { $set: { "items.$.quantity": newQuantity } }, );
        }

        return res
            .status(200)
            .json({ message: "cart quantity decreased successfully", success: true });
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false });
    }
}
// export async function removeproduct(req, res) {}

export async function createordercontroller(req, res) {
    try {
        const cart = await cartpayment(req.user._id);

        if (!cart || !cart.items || cart.items.length === 0 || !cart.totalprice) {
            return res.status(400).json({
                message: "Cart is empty",
                success: false,
            });
        }
        const order = await createorder({
            amount: cart.totalprice,
            currency: cart.currency || "INR",
        });

        const payment = await paymentmodel.create({
            user: req.user._id,
            razorpay: {
                orderId: order.id,
            },
            price: {
                amount: cart.totalprice,
                currency: cart.currency || "INR",
            },
            orderItem: cart.items.map((item) => ({
                title: item.product?.title,
                productId: item.product?._id,
                varientId: item.varient || item.product?.varient?._id,
                quantity: item.quantity,
                description: item.product?.description,
                images: (item.product?.varient?.images?.length
                    ? item.product.varient.images
                    : item.product?.images) || [],
                price: item.product?.varient?.price || item.price || {
                    amount: cart.totalprice,
                    currency: cart.currency || "INR",
                },
            })),
        });

        return res.status(200).json({
            message: "Order create successfully",
            success: true,
            order,
            payment,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false,
        });
    }
}

export async function verifyorder(req, res) {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const payment = await paymentmodel.findOne({
            "razorpay.orderId": razorpay_order_id,
            status: "pending",
        });
        if (!payment) {
            return res.status(400).json({
                message: "payment not found",
                success: false,
            });
        }
        const razorpaySecret = process.env.Razorpaysecret || process.env.RAZORPAY_KEY_SECRET;
        const ispaymentvalid = validatePaymentVerification(
            {
                order_id: razorpay_order_id,
                payment_id: razorpay_payment_id,
            },
            razorpay_signature,
            razorpaySecret
        );

        if (!ispaymentvalid) {
            payment.status = "failed";
            await payment.save();
            return res.status(400).json({
                message: "payment verification failed",
                success: false,
            });
        }
        payment.status = "paid";
        payment.razorpay.paymentId = razorpay_payment_id;
        payment.razorpay.signature = razorpay_signature;
        await payment.save();

        await cartmodel.findOneAndUpdate(
            { user: req.user._id },
            { $set: { items: [] } }
        );

        return res.status(200).json({
            message: "payment verified",
            success: true,
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false,
        });
    }
}
import express from "express";
import { auththenticateuser } from "../middlewares/authmiddleware.js";
import {
  Addtocart,
  getcart,
  Incrementcartquantity,
  decreaseQuantity,
  createordercontroller,
  verifyorder
} from "../controllers/cartcontroller.js";
import { validateAddtocart } from "../validator/cartvalidator.js";
import { validateincrementcartitem } from "../validator/cartvalidator.js";
import { validatedecrementitem } from "../validator/cartvalidator.js";

const router = express.Router();

router.post(
  "/add/:productId/:varientId",
  auththenticateuser,
  validateAddtocart,
  Addtocart,
);
router.get("/", auththenticateuser, getcart);

router.patch(
  "/quantity/increment/:productId/:varientId",
  auththenticateuser,
  validateincrementcartitem,
  Incrementcartquantity,
);
router.patch(
  "/quantity/decrement/:productId/:varientId",
  auththenticateuser,
  validatedecrementitem,
  decreaseQuantity,
);
router.post("/payment/create/order", auththenticateuser, createordercontroller);

router.post("/payment/verify/order",auththenticateuser,verifyorder)

export default router;

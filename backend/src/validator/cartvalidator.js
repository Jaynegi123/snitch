import { param, body, validationResult } from "express-validator";

const validaterequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      errors: errors.array(),
    });
  }
  next();
};

export const validateAddtocart = [
  param("productId").isMongoId().withMessage("Invalid product Id"),
  param("varientId").isMongoId().withMessage("Invalid varient Id"),
  body("quantity")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1"),
  validaterequest,
];

export const validateincrementcartitem = [
  param("productId").isMongoId().withMessage("Invalid product Id"),
  param("varientId").optional().isMongoId().withMessage("Invalid varientid"),
  validaterequest,
];
export const validatedecrementitem = [
  param("productId").isMongoId().withMessage("Invalid product Id"),
  param("varientId").optional().isMongoId().withMessage("Invalid varientid"),
  validaterequest,
];

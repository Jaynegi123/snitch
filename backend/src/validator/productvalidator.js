import { body, validationResult } from 'express-validator'


function validatefunction(req, res, next) {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({
            message: "validate error",
            error: error.array()
        })
    }
    next()
}
const createproductvalidator = [
    body("title").notEmpty().withMessage("Title is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("priceAmount").notEmpty().withMessage("Price amount is required"),
    body("priceCurrency").notEmpty().withMessage("Price currency is required"),
    validatefunction
];
export default createproductvalidator
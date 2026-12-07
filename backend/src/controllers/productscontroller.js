import { json } from "body-parser";
import productmodel from "../models/productmodel.js";
import uploadfile from "../services/storageservice.js";
import Like from "../models/likemodel.js";

export async function createproduct(req, res) {
    console.log("content-type:", req.headers["content-type"]);
    console.log("files count:", req.files ? req.files.length : 0);
    console.log("single file:", req.file ? "yes" : "no");
    try {
        const { title, description, priceAmount, priceCurrency } = req.body;
        const seller = req.user;

        const files = Array.isArray(req.files) ?
            req.files : [
                ...(req.file ? [req.file] : [])
            ];

        const uploaded = await Promise.all(
            files.map((file) =>
                uploadfile({ buffer: file.buffer, fileName: file.originalname })
            )
        );

        const images = uploaded.map((img) => ({ url: img.url, alt: title }));

        const product = await productmodel.create({
            title,
            description,
            price: {
                amount: Number(priceAmount),
                currency: priceCurrency || "INR"
            },
            images,
            seller: seller._id
        });

        return res.status(201).json({
            message: "Product created successfully",
            success: true,
            product
        });
    } catch (error) {
        console.error("createproduct error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
}
export async function getsellerproduct(req, res) {
    const seller = req.user;
    try {
        const products = await productmodel.find({ seller: seller._id });

        return res.status(200).json({
            message: "Products retrieved successfully",
            success: true,
            products
        });
    } catch (error) {
        console.error("getsellerproduct error:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
export async function getallproducts(req, res) {
    const products = await productmodel.find();

    return res.status(200).json({
        message: "product fetched successfully",
        success: true,
        products
    })

}
export async function getproductdetail(req, res) {

    const { id } = req.params;
    const product = await productmodel.findById(id);


    if (!product) {
        return res.status(404).json({
            message: "product Not found",
            success: false
        })
    }

    return res.status(200).json({
        message: "user productfetched",
        success: true,
        product
    })

}
import mongoose from "mongoose";


const ALLOWED_CURRENCIES = ["USD", "INR", "GBP", "JPY", "EUR"];

export async function Addproductvarient(req, res) {
    try {
        const { productId } = req.params;

        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({ message: "invalid product id", success: false });
        }

        // only the seller who owns the product can add variants
        const product = await productmodel.findOne({
            _id: productId,
            seller: req.user._id,
        });

        if (!product) {
            return res.status(404).json({ message: "product not found", success: false });
        }

        // ---- stock (schema default is 0) ----
        const stock =
            req.body.stock === undefined || req.body.stock === "" ?
            0 :
            Number(req.body.stock);

        if (!Number.isInteger(stock) || stock < 0) {
            return res.status(400).json({ message: "valid stock is required", success: false });
        }

        // ---- price (amount is required in the variant schema) ----
        const rawPrice = req.body.price || req.body.priceAmount;
        const amount =
            rawPrice === undefined || rawPrice === "" ?
            product.price.amount // fall back to the product's price
            :
            Number(rawPrice);

        if (!Number.isFinite(amount) || amount < 0) {
            return res.status(400).json({ message: "valid price is required", success: false });
        }

        const currency = req.body.currency || product.price.currency || "INR";
        if (!ALLOWED_CURRENCIES.includes(currency)) {
            return res.status(400).json({
                message: `currency must be one of ${ALLOWED_CURRENCIES.join(", ")}`,
                success: false,
            });
        }

        // ---- attribute (Map of String) ----
        let rawAttribute;
        try {
            rawAttribute = JSON.parse(req.body.attribute || "{}");
        } catch {
            return res.status(400).json({ message: "attribute must be valid JSON", success: false });
        }

        if (
            typeof rawAttribute !== "object" ||
            rawAttribute === null ||
            Array.isArray(rawAttribute)
        ) {
            return res.status(400).json({ message: "attribute must be an object", success: false });
        }

        const attribute = {};
        for (const [key, value] of Object.entries(rawAttribute)) {
            const k = key.trim();
            if (!k) continue;

            // Mongoose Map keys cannot contain "." or start with "$"
            if (k.includes(".") || k.startsWith("$")) {
                return res.status(400).json({
                    message: `invalid attribute name "${k}"`,
                    success: false,
                });
            }

            attribute[k] = String(value).trim(); // schema expects strings
        }

        // ---- upload images only after everything else is valid ----
        const files = req.files || [];
        const uploaded = await Promise.all(
            files.map((file) =>
                uploadfile({
                    buffer: file.buffer,
                    fileName: file.originalname,
                })
            )
        );

        // schema expects images: [{ url }]
        const images = uploaded.map((img) => ({
            url: typeof img === "string" ? img : img.url,
        }));

        // ---- save ----
        product.varient.push({
            images,
            stock,
            attribute,
            price: { amount, currency },
        });

        await product.save();

        // newly added variant (now has its own _id); flattenMaps turns the Map into a plain object
        const savedVariant = product.varient[product.varient.length - 1].toObject({
            flattenMaps: true,
        });

        return res.status(201).json({
            message: "variant added",
            success: true,
            varient: savedVariant, // Sellerproduct reads response.varient
        });
    } catch (error) {
        console.error("Addproductvarient error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({ message: error.message, success: false });
        }

        return res.status(500).json({ message: "server error", success: false });
    }
}

export async function getlikeproduct(req, res) {
    const { productId, varientId } = req.params;
    const userId = req.user ?._id;

    if (!userId) {
        return res.status(401).json({
            message: "Please login to like the product",
            success: false,
        });
    }

    const product = await productmodel.findOne({
        _id: productId,
        "varient._id": varientId,
    });

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product or variant not found",
        });
    }

    const existingLike = await Like.findOne({
        userId,
        productId,
        variantId: varientId,
    });

    if (existingLike) {
        await Like.findByIdAndDelete(existingLike._id);
        return res.status(200).json({
            success: true,
            message: "Variant unliked",
            unliked: true,
            like: null,
        });
    }

    const likedProduct = await Like.create({
        userId,
        productId,
        variantId: varientId,
    });

    return res.status(200).json({
        success: true,
        message: "Variant liked",
        unliked: false,
        like: likedProduct,
    });
}

export async function searchproduct(req, res) {
    const rawTerm =
        req.query.productname || req.params.productname || req.query.varientname || req.query.variantname || req.query.q;

    // Check if search input is provided
    if (!rawTerm || !rawTerm.trim()) {
        return res.status(400).json({
            message: "Please provide product name or variant name",
            success: false,
        });
    }

    const term = rawTerm.trim().toLowerCase();
    const words = term.split(/\s+/).filter(Boolean);

    // Create search conditions
    const searchConditions = [
        { title: { $regex: term, $options: "i" } },
        { description: { $regex: term, $options: "i" } },
        { "varient.attribute.color": { $regex: term, $options: "i" } },
        { "varient.attribute.size": { $regex: term, $options: "i" } },
        ...words.map((w) => ({ title: { $regex: w, $options: "i" } })),
        ...words.map((w) => ({ "varient.attribute.color": { $regex: w, $options: "i" } })),
        ...words.map((w) => ({ "varient.attribute.size": { $regex: w, $options: "i" } })),
    ];

    // Find matching products
    const products = await productmodel.find({
        $or: searchConditions,
    });

    if (products.length === 0) {
        return res.status(200).json({
            message: "Product not found",
            success: true,
            products: [],
            data: [],
        });
    }

    // Map each product and see if any variant matched specific search attributes
    const productVariantsMap = products.map((product) => {
        const p = product.toObject ? product.toObject({ flattenMaps: true }) : product;
        const variants = p.varient || [];
        const matched = variants.filter((v) => {
            const attrs = v.attribute || {};
            return Object.entries(attrs).some(([key, val]) => {
                const vStr = String(val).toLowerCase().trim();
                if (key.toLowerCase() === "size") {
                    return words.includes(vStr);
                }
                return words.some(
                    (w) =>
                    w === vStr ||
                    (w.length >= 3 && vStr.includes(w)) ||
                    (vStr.length >= 3 && w.includes(vStr))
                );
            });
        });
        return { p, variants, matched };
    });

    const anyVariantMatched = productVariantsMap.some((item) => item.matched.length > 0);

    const results = [];
    for (const { p, variants, matched }
        of productVariantsMap) {
        if (anyVariantMatched) {
            // Return only the specific variants that matched the color/size/attribute
            for (const v of matched) {
                results.push({
                    _id: p._id,
                    productId: p._id,
                    variantId: v._id,
                    title: p.title,
                    description: p.description,
                    price: v.price || p.price,
                    images: v.images && v.images.length > 0 ? v.images : p.images,
                    attribute: v.attribute,
                    stock: v.stock,
                });
            }
        } else {
            // If search was general (e.g. "shirt"), return all variants of the matched product
            if (variants.length > 0) {
                for (const v of variants) {
                    results.push({
                        _id: p._id,
                        productId: p._id,
                        variantId: v._id,
                        title: p.title,
                        description: p.description,
                        price: v.price || p.price,
                        images: v.images && v.images.length > 0 ? v.images : p.images,
                        attribute: v.attribute,
                        stock: v.stock,
                    });
                }
            } else {
                results.push({
                    _id: p._id,
                    productId: p._id,
                    title: p.title,
                    description: p.description,
                    price: p.price,
                    images: p.images,
                });
            }
        }
    }

    return res.status(200).json({
        message: "Products found successfully",
        success: true,
        products: results,
        data: results,
    });
}
// export async function searchProduct(req, res) {
//     const rawTerm =
//         req.query.productname ||
//         req.params.productname ||
//         req.query.variantname ||
//         req.query.varientname ||
//         req.query.q;

//     if (typeof rawTerm !== "string" || !rawTerm.trim()) {
//         return res.status(400).json({
//             message: "Please provide a product or variant name",
//             success: false,
//         });
//     }

//     const term = rawTerm.trim();
//     const words = term.split(/\s+/);

//     const fields = [
//         "title",
//         "description",
//         "varient.attribute.color",
//         "varient.attribute.size",
//     ];

//     const conditions = fields.flatMap((field) =>
//         words.map((word) => ({
//             [field]: { $regex: word, $options: "i" },
//         }))
//     );

//     const products = await productmodel.find({ $or: conditions });

//     return res.status(200).json({
//         message: products.length ? "Products found successfully" : "Product not found",
//         success: true,
//         products,
//     });
// }
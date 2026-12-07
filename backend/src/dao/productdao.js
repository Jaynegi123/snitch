import productmodel from "../models/productmodel.js";

export const stockofvarient = async (productId, varientId) => {
  const product = await productmodel.findOne({
    _id: productId,
    "varient._id": varientId,
  });

  if (!product) return 0;

  const varient = product.varient.find(
    (v) => v._id.toString() === varientId.toString(),
  );

  return varient ? varient.stock : 0;
};

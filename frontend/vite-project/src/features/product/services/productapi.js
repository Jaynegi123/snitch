import axios from "axios";

const productapiInstance = axios.create({
  baseURL: "/api/products",
  withCredentials: true,
});
export async function createproduct(formData) {
  const response = await productapiInstance.post("/", formData);
  return response.data;
}

export async function getsellerproduct() {
  const response = await productapiInstance.get("/seller");
  return response.data;
}
export async function getallproducts() {
  const response = await productapiInstance.get("/");
  return response.data;
}

export async function getproductbyId(productId) {
  const response = await productapiInstance.get(`/detail/${productId}`);
  return response.data;
}

export async function addproductvarient(productId, data) {
  const formData = new FormData();
  formData.append("stock", data.stock);
  formData.append("price", data.price);
  formData.append("currency", data.currency);
  formData.append("attribute", JSON.stringify(data.attribute));
  data.images.forEach((file) => formData.append("images", file));

  const response = await axios.post(
    "/api/products/" + productId + "/varients",
    formData,
  );
  return response.data;
}
export async function getlikeproduct(productId, varientId) {
  const pId = typeof productId === "object" ? productId.productId : productId;
  const vId =
    typeof productId === "object"
      ? productId.varientId || productId.variantId
      : varientId;

  if (!pId || !vId) {
    throw new Error("productId and varientId are required to like a product");
  }

  const response = await productapiInstance.get(`/like/${pId}/${vId}`);
  return response.data;
}
export async function searchproduct(productname) {
  const response = await productapiInstance.get(`/search/${productname}`);
  return response.data;
}

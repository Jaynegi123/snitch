import axios from "axios";

const cartapiInstance = axios.create({
  baseURL: "/api/cart",
  withCredentials: true,
});

export const addItem = async ({ productId, varientId }) => {
  const response = await cartapiInstance.post(
    `/add/${productId}/${varientId}`,
    {
      quantity: 1,
    },
  );
  return response.data;
};

export const getcart = async () => {
  const response = await cartapiInstance.get("/");
  return response.data;
};

export const incrementcartitem = async ({ productId, varientId }) => {
  const response = await cartapiInstance.patch(
    `/quantity/increment/${productId}/${varientId}`,
  );
  return response.data;
};

export const decreasecartitemapi = async ({ productId, varientId }) => {
  const response = await cartapiInstance.patch(
    `/quantity/decrement/${productId}/${varientId}`,
  );
  return response.data;
};

export const createcartorder = async () => {
  const response = await cartapiInstance.post("/payment/create/order");
  return response.data;
};
export const verifycartorder = async ({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) => {
  const response = await cartapiInstance.post("/payment/verify/order", {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  });
  return response.data;
};
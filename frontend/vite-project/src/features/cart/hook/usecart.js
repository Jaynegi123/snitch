import {
    addItem as addItemtocart,
    setItem,
    incrementcartitems,
    decreasecartitem,
} from "../state/cartslice.js";
import { addItem, getcart, incrementcartitem, decreasecartitemapi, createcartorder, verifycartorder } from "../service/cartapi.js";
import { useDispatch } from "react-redux";

export const usecart = () => {
    const dispatch = useDispatch();

    async function handleaddItem({ productId, varientId }) {
        const data = await addItem({ productId, varientId });
        await handlegetcart(); // refresh the cart so the badge and /cart are up to date
        return data;
    }

    async function handlegetcart() {
        const data = await getcart();
        dispatch(setItem(data.cart));
    }

    async function handleIncrement({ productId, varientId }) {
        try {
            await incrementcartitem({ productId, varientId });
            await handlegetcart();
        } catch (error) {
            console.error(error.response);
        }
    }
    async function handledrement({ productId, varientId }) {
        try {
            await decreasecartitemapi({ productId, varientId });
            await handlegetcart(); // reload the cart from the server
        } catch (error) {
            console.error(error.response);
        }
    }
    async function handlecreateorder() {
        const data = await createcartorder();
        return data.order;
    }
    async function handlevarify({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
        const data = await verifycartorder({ razorpay_order_id, razorpay_payment_id, razorpay_signature });
        return data.success;
    }

    return { handleaddItem, handlegetcart, handleIncrement, handledrement, handlecreateorder, handlevarify };
};

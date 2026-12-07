import {
    createproduct,
    getsellerproduct,
    getallproducts,
    getproductbyId,
    addproductvarient,
    getlikeproduct,
    searchproduct,
} from "../services/productapi.js";
import { useDispatch } from "react-redux";
import {
    setsellerproduct,
    setproducts,
    setlikeproduct,
    removelikeproduct,
    searchproduct as setsearchresult,
} from "../state/productslice.js";

export const useproduct = () => {
    const dispatch = useDispatch();

    async function handlecreateproduct(formData) {
        const data = await createproduct(formData);
        return data.product;
    }

    async function handlegetsellerproduct() {
        const data = await getsellerproduct();

        dispatch(setsellerproduct(data.products));

        return data.products;
    }
    async function handlegetproducts() {
        const data = await getallproducts();
        dispatch(setproducts(data.products));
    }
    async function handleproductbyId(productId) {
        const data = await getproductbyId(productId);
        return data.product;
    }
    async function handleAddproductvarient(productId, newproductvarient) {
        const data = await addproductvarient(productId, newproductvarient);
        return data;
    }
    async function handlegetlikeproduct(productId, varientId) {
        if (!productId || !varientId) {
            console.warn("handlegetlikeproduct requires both productId and varientId");
            return null;
        }
        const data = await getlikeproduct(productId, varientId);
        if (data ?.unliked) {
            dispatch(removelikeproduct({ productId, variantId: varientId }));
        } else {
            const likeItem = data ?.like || data ?.likeproduct;
            if (likeItem) {
                dispatch(setlikeproduct(likeItem));
            }
        }
        return data;
    }
    async function handlesearchproduct(productname) {
        const data = await searchproduct(productname);
        const list = data?.products || data?.data || [];
        dispatch(setsearchresult(list));
        return list;
    }

    return {
        handlecreateproduct,
        handlegetsellerproduct,
        handlegetproducts,
        handleproductbyId,
        handleAddproductvarient,
        handlegetlikeproduct,
        handlesearchproduct
    };
};
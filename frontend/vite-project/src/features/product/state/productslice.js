import { createSlice } from "@reduxjs/toolkit";

const loadInitialLikes = () => {
    try {
        const saved = localStorage.getItem("snitch_liked_products_data");
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
};

const productSlice = createSlice({
    name: "product",
    initialState: {
        sellerproduct: [],
        products: [],
        searchresult: [],
        likeproduct: loadInitialLikes(),
    },
    reducers: {
        setsellerproduct: (state, action) => {
            state.sellerproduct = action.payload;
        },
        setproducts: (state, action) => {
            state.products = action.payload;
        },
        setlikeproduct: (state, action) => {
            if (!action.payload) return;
            if (Array.isArray(action.payload)) {
                state.likeproduct = action.payload;
            } else {
                const item = action.payload;
                const exists = state.likeproduct.some((p) => {
                    const pId = String(p.productId ?._id || p.productId || "");
                    const targetPid = String(item.productId ?._id || item.productId || "");
                    const vId = String(p.variantId || p.varientId || "");
                    const targetVid = String(item.variantId || item.varientId || "");
                    return (
                        (p._id && p._id === item._id) ||
                        (pId && targetPid && pId === targetPid && vId === targetVid)
                    );
                });
                if (!exists) {
                    state.likeproduct.push(item);
                }
            }
            try {
                localStorage.setItem(
                    "snitch_liked_products_data",
                    JSON.stringify(state.likeproduct),
                );
            } catch (e) {
                console.error("Could not persist likes", e);
            }
        },
        removelikeproduct: (state, action) => {
            const { productId, variantId } = action.payload || {};
            state.likeproduct = state.likeproduct.filter((p) => {
                const pId = String(p.productId ?._id || p.productId || "");
                const vId = String(p.variantId || p.varientId || "");
                return !(
                    pId === String(productId) &&
                    (!variantId || vId === String(variantId))
                );
            });
            try {
                localStorage.setItem(
                    "snitch_liked_products_data",
                    JSON.stringify(state.likeproduct),
                );
            } catch (e) {
                console.error("Could not persist likes", e);
            }
        },

        searchproduct: (state, action) => {
            state.searchresult = action.payload;
        }
    },
});

export const {
    setsellerproduct,
    setproducts,
    setlikeproduct,
    removelikeproduct,
    searchproduct
} = productSlice.actions;

export default productSlice.reducer;
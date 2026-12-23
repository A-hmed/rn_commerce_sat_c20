import {CartResponse} from "@/src/features/cart/model/CartResponse.ts";
import {createAsyncThunk, createSlice, isAnyOf} from "@reduxjs/toolkit";
import {Product} from "@/src/api/model/ProductsResponse.ts";
import {RootState} from "@/src/store/AppStore.ts";
import {ShippingAddress} from "@/src/features/cart/model/ShippingAddress.ts";
import axios from "axios";
import {CustomApiError} from "@/src/features/common/model/CustomApiError.ts";
import {addToCart, getCart, placeOrder, removeFromCart, updateCartQty} from "@/src/features/cart/api/CartApis.ts";

interface CartState {
    response: CartResponse;
    loading: boolean;
    error: string | null;
    updatingIds: Record<string, boolean>
}

const initialState: CartState = {
    response: emptyCart(),
    loading: false,
    error: null,
    updatingIds: {}
}

function emptyCart(): CartResponse {
    return {
        cartId: "98127y38sd",
        data: {
            _id: "",
            cartOwner: "",
            products: [],
            totalCartPrice: 0
        },
        numOfCartItems: 0,
        status: "success"

    }
}


const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder.addCase(getCartThunk.pending, state => {
            state.loading = true
            state.error = null
        })
            .addCase(getCartThunk.rejected, (state, action) => {
                state.loading = false
                state.error = `${action.payload}`
            })
            .addCase(placeOrderThunk.fulfilled, state => {
                state.response = emptyCart()
            })


        builder.addMatcher(isAnyOf(getCartThunk.fulfilled,
            addToCartThunk.fulfilled,
            updateCartCountThunk.fulfilled,
            removeFromCartThunk.fulfilled), (state, action) => {
            state.loading = false
            state.error = null
            state.response = action.payload
        })

        builder.addMatcher(isAnyOf(addToCartThunk.pending,
            updateCartCountThunk.pending,
            removeFromCartThunk.pending), (state,
                                           action) => {
            let productId = "productId" in action.meta.arg ? action.meta.arg.productId : action.meta.arg.id
            state.updatingIds[productId] = true
        })
        builder.addMatcher(isAnyOf(addToCartThunk.fulfilled,
            updateCartCountThunk.fulfilled,
            removeFromCartThunk.fulfilled, addToCartThunk.rejected,
            updateCartCountThunk.rejected,
            removeFromCartThunk.rejected), (state, action) => {
            let productId = "productId" in action.meta.arg ? action.meta.arg.productId : action.meta.arg.id
            delete state.updatingIds[productId]
        })
    }
})

export const getCartThunk =
    createAsyncThunk("cart/get", async (_: void, {rejectWithValue}) => {
        try {
            return await getCart()
        } catch (e) {
            return rejectWithValue(`${e}`)
        }
    })

export const addToCartThunk =
    createAsyncThunk("cart/add", async (product: Product, {rejectWithValue}) => {
        try {
            return await addToCart(product.id)
        } catch (e) {
            return rejectWithValue(`${e}`)
        }
    })
export const removeFromCartThunk =
    createAsyncThunk("cart/remove", async (product: Product, {rejectWithValue}) => {
        try {
            return await removeFromCart(product.id)
        } catch (e) {
            return rejectWithValue(`${e}`)
        }
    })
export const updateCartCountThunk =
    createAsyncThunk("cart/update", async ({productId, count}: {
        productId: string,
        count: string
    }, {rejectWithValue}) => {
        try {
            return await updateCartQty({productId, count})
        } catch (e) {
            return rejectWithValue(`${e}`)
        }
    })
export const placeOrderThunk =
    createAsyncThunk<void, ShippingAddress, { state: { cart: CartState }, rejectValue: string }>(
        "cart/placeOrder", async (shippingAddress, {getState, rejectWithValue}) => {
            try {
                await placeOrder(getState().cart.response.cartId, shippingAddress)
            } catch (e) {
                const message = axios.isAxiosError<CustomApiError>(e) ? e.response?.data?.message : undefined
                return rejectWithValue(message ?? "Something went wrong please try again")
            }
        })
// export const {addToCart, updateCount, removeFromCart} = cartSlice.actions

export const selectCartProductCount = (state: RootState, productId: string) => {
    const cartEntry = state.cart.response.data.products.find(item => item.product.id === productId)
    return cartEntry?.count ?? 0
}

export default cartSlice.reducer;
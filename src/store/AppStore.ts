import {configureStore} from "@reduxjs/toolkit";
import cartSlice from "@/src/features/cart/slice/CartSlice.ts";

export const appStore = configureStore({
    reducer: {
        cart: cartSlice,
    }
})

export type RootState = ReturnType<typeof appStore.getState>
export type AppDispatch = typeof appStore.dispatch
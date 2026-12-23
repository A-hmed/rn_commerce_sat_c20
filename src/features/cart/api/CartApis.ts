import { CartResponse} from "@/src/features/cart/model/CartResponse.ts";
import apiClient from "@/src/core/ApiClient.ts";
import {ShippingAddress} from "@/src/features/cart/model/ShippingAddress.ts";

export async function getCart(): Promise<CartResponse> {
    const response = await apiClient.get<CartResponse>("cart")
    return response.data
}

export async function addToCart(productId: string): Promise<CartResponse> {
    await apiClient.post<CartResponse>("cart", {productId})
    ////Todo: Request BE to change add to cart response to match rest of cart apis
    return getCart()
}

export async function removeFromCart(productId: string): Promise<CartResponse> {
    const response = await apiClient.delete<CartResponse>(`cart/${productId}`)
    return response.data
}

export async function updateCartQty({productId, count}: { productId: string, count: string }): Promise<CartResponse> {
    const response = await apiClient.put<CartResponse>(`cart/${productId}`, {count})
    return response.data
}

export async function placeOrder(cartId: string, shippingAddress: ShippingAddress): Promise<void> {
    await apiClient.post(`orders/${cartId}`, {shippingAddress})
}

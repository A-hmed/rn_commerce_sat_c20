import {Product} from "@/src/api/model/ProductsResponse.ts";

export interface CartResponse {
    status:         string;
    numOfCartItems: number;
    cartId:         string;
    data:           Cart;
}

export interface Cart {
    _id:            string;
    cartOwner:      string;
    products:       CartEntry[];
    totalCartPrice: number;
}

export interface CartEntry {
    count:   number;
    _id:     string;
    product: Product;
    price:   number;
}

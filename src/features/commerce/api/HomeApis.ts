import {CategoriesResponse, Category} from "../../../api/model/CategoriesResponse.ts";
import apiClient from "../../../core/ApiClient.ts";
import {Product, ProductsResponse} from "../../../api/model/ProductsResponse.ts";

export async function getCategories(): Promise<Category[]> {
    const response = await apiClient.get<CategoriesResponse>('categories')
    return response.data.data;
}
export async function getProducts(): Promise<Product[]> {
    const response = await apiClient.get<ProductsResponse>('products')
    return response.data.data;
}
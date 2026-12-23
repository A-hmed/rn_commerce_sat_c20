import axios from "axios";
import {AuthResponse} from "@/src/features/auth/model/AuthResponse.ts";
import apiClient from "@/src/core/ApiClient.ts";
import {tokenStorage} from "@/src/core/TokenStorage.ts";

export async function login(email: string, password: string): Promise<void> {
    const response = await apiClient.post<AuthResponse>("auth/signin", {email, password})
    if (response.data.token) {
        await tokenStorage.save(response.data.token)
    }
    return;
}
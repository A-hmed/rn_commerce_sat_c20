import axios from "axios";
import {AuthResponse} from "@/src/features/auth/model/AuthResponse.ts";
import apiClient from "@/src/core/ApiClient.ts";

export async function login(email: string, password: string): Promise<void> {
    const response = await apiClient.post<AuthResponse>("auth/signin", {email, password})
    //todo: save user token in local storage
    return;
}
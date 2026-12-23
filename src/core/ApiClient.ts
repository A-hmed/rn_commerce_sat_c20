import axios, {InternalAxiosRequestConfig, AxiosResponse, AxiosError} from 'axios';
import {tokenStorage} from "@/src/core/TokenStorage.ts";

const apiClient = axios.create({
    baseURL: 'https://ecommerce.routemisr.com/api/v1/',
    headers: {
        'Content-Type': 'application/json'
    }
});


const formatJson = (data: unknown) => JSON.stringify(data, null, 2);

if (__DEV__) {
    // 1. Request Interceptor
    apiClient.interceptors.request.use(
       async (config: InternalAxiosRequestConfig) => {
            const token = await tokenStorage.get()
           if(token) {
               config.headers.token = token;
           }
            const method = config.method?.toUpperCase() || 'UNKNOWN';
            const fullUrl = `${config.baseURL || ''}${config.url || ''}`;

            console.log(`\n🔵 [REQ] ${method} ${fullUrl}`);
            if (config.params) console.log('   Params:', formatJson(config.params));
            if (config.data) console.log('   Body:', formatJson(config.data));

            return config;
        },
        (error: AxiosError) => {
            console.error('🔴 [REQ ERROR]', error.message);
            return Promise.reject(error);
        }
    );

    // 2. Response & Error Interceptor
    apiClient.interceptors.response.use(
        (response: AxiosResponse) => {
            console.log(`\n🟢 [RES ${response.status}] ${response.config.url}`);
            if (response.data) console.log('   Data:', formatJson(response.data));

            return response;
        },
        (error: AxiosError) => {
            const status = error.response?.status || 'NETWORK_ERR';
            const url = error.config?.url || 'Unknown URL';

            console.log(`\n🔴 [ERR ${status}] ${url}`);
            if (error.response?.data) {
                console.log('   Error Body:', formatJson(error.response.data));
            } else {
                console.log('   Message:', error.message);
            }

            return Promise.reject(error);
        }
    );
}

export default apiClient;
//
// dio.interceptor.add()
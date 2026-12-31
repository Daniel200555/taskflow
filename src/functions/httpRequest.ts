
import axios, {type AxiosRequestConfig} from "axios";

async function httpRequest<T = unknown, B = unknown>(url: string, method: string = "GET", data?: B, headers: Record<string, string> = {}): Promise<T> {
    const config: AxiosRequestConfig<B> = {url, method, data, headers: {
        Accept: 'application/json;odata=verbose',
        ...headers,
    }}
    const response = await axios<T>(config);
    return response.data;
}

export default httpRequest;
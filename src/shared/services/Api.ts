import axios, { AxiosError, AxiosInstance } from 'axios'
import { API_URL } from "@/src/core/api/constants";
import { ApiRoutes } from "@/src/core/api/routes";
import { ApiResponse } from "@/src/core/api/models/Api";

export class Api<T> {
  baseUrl: string = '';
  api: AxiosInstance;

  constructor() {
    this.baseUrl = API_URL || "http://localhost:3000/api";
    this.api = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    })
  }

  async get(route: ApiRoutes, id: number = 0): Promise<ApiResponse<T>> {
    const finalRoute = id ? `${route}/${id}` : route;
    const response = await this.api.get(finalRoute);

    return response.data;
  }

  async post<T, R = T>(route: ApiRoutes, data: T): Promise<ApiResponse<R>> {
    try {
      const response = await this.api.post(route, data);
      return response.data;
    } catch (err) {
      const error = err as AxiosError<ApiResponse<R>>;

      const { data } = error.response || {};

      return {
        metadata: {
          success: false,
          message: data?.metadata.message || error.message,
          status: error.response?.status || 500,
        },
        data: null,
      }
    }
  }

  async put(route: ApiRoutes, id: number, data: T): Promise<ApiResponse<T>> {
    try {
      const finalRoute = `${route}/${id}`;
      const response = await this.api.put(finalRoute, data);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse<T>>;
      const { data } = axiosError.response || {};

      return {
        metadata: {
          success: false,
          message: data?.metadata.message || axiosError.message,
          status: axiosError.response?.status || 500,
        },
        data: null,
      }
    }
  }

  async patch(route: ApiRoutes, id: number, data: T): Promise<ApiResponse<T>> {
    try {
      const finalRoute = `${route}/${id}`;
      const response = await this.api.patch(finalRoute, data);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse<T>>;
      const { data } = axiosError.response || {};

      return {
        metadata: {
          success: false,
          message: data?.metadata.message || axiosError.message,
          status: axiosError.response?.status || 500,
        },
        data: null,
      }
    }
  }

  async delete(route: ApiRoutes, id: number): Promise<ApiResponse<T>> {
    try {
      const finalRoute = `${route}/${id}`;
      const response = await this.api.delete(finalRoute);
      return response.data;
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse<T>>;
      const { data } = axiosError.response || {};

      return {
        metadata: {
          success: false,
          message: data?.metadata.message || axiosError.message,
          status: axiosError.response?.status || 500,
        },
        data: null,
      }
    }
  }
}
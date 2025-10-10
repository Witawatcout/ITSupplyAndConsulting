import { useAuthStore } from "@/store/auth";

export function useApi() {
  const auth = useAuthStore();

  async function request<T>(
    url: string,
    options: {
      method?: "GET" | "POST" | "PUT" | "DELETE";
      body?: any;
      params?: Record<string, any>;
      headers?: Record<string, string>;
    } = {}
  ): Promise<T> {
    try {
      const res = await $fetch(url, {
        method: options.method || "GET",
        body: options.body,
        params: options.params,
        headers: {
          ...(options.headers || {}),
          Authorization: auth.token ? `Bearer ${auth.token}` : "",
        },
      });

      // ✅ แก้ตรงนี้ — ใช้ type assertion
      return res as T;
    } catch (error: any) {
      console.error("❌ API Error:", error);
      throw createError({
        statusCode: error?.statusCode || 500,
        statusMessage: error?.data?.statusMessage || "Server Error",
      });
    }
  }

  return {
    get: <T>(url: string, params?: any) => request<T>(url, { method: "GET", params }),
    post: <T>(url: string, body?: any) => request<T>(url, { method: "POST", body }),
    put: <T>(url: string, body?: any) => request<T>(url, { method: "PUT", body }),
    del: <T>(url: string, params?: any) => request<T>(url, { method: "DELETE", params }),
  };
}

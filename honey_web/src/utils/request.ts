import { Message } from '@arco-design/web-vue'; // 如果你用的是 Arco Design 提示组件，可自行替换为你的 UI 提示

// 1. 定义扩展的请求配置类型
export interface RequestOptions extends RequestInit {
  params?: Record<string, any>; // GET 请求的 URL 查询参数
  timeout?: number;            // 超时时间（毫秒），默认 10000ms
  showError?: boolean;         // 是否开启自动错误提示，默认 true
}

// 2. 定义统一的响应数据结构（根据你的后端规范调整）
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

// 3. 基础配置
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'; // 结合 Vite 环境变量
const DEFAULT_TIMEOUT = 10000;

class HttpRequest {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  /**
   * 核心请求方法
   */
  public async request<T = any>(endpoint: string, options: RequestOptions = {}): Promise<T> {
    const {
      params,
      timeout = DEFAULT_TIMEOUT,
      showError = true,
      headers = {},
      ...restOptions
    } = options;

    // 1. 处理 URL 和 Query 参数 (GET)
    let url = endpoint.startsWith('http') ? endpoint : `${this.baseURL}${endpoint}`;
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, String(value));
        }
      });
      const queryString = searchParams.toString();
      if (queryString) {
        url += (url.includes('?') ? '&' : '?') + queryString;
      }
    }

    // 2. 处理请求头（自动注入 Token）
    const token = localStorage.getItem('token');
    const computedHeaders: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    };

    // 3. 实现请求超时控制 (AbortController)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      // 4. 发起 fetch 请求
      const response = await fetch(url, {
        ...restOptions,
        headers: computedHeaders,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // 5. 处理 HTTP 状态码异常
      if (!response.ok) {
        throw new Error(`HTTP Error! Status: ${response.status}`);
      }

      // 6. 解析响应数据 (根据后端设计，可能直接返回 JSON 或包装对象)
      const res: ApiResponse<T> = await response.json();

      // 7. 业务状态码拦截（假设 200 或 0 代表成功）
      const successCode = 200; // 根据你的后端业务码修改
      if (res.code !== undefined && res.code !== successCode) {
        if (showError) {
          Message.error(res.message || '请求失败');
        }
        return Promise.reject(new Error(res.message || '请求失败'));
      }

      // 如果后端没有统一的 { code, data, message } 结构，可以直接返回 response.json()
      return (res.data !== undefined ? res.data : res) as T;

    } catch (error: any) {
      clearTimeout(timeoutId);

      let errorMsg = error.message;
      if (error.name === 'AbortError') {
        errorMsg = '请求超时，请稍后重试';
      } else if (!navigator.onLine) {
        errorMsg = '网络连接已断开，请检查网络';
      }

      if (showError) {
        Message.error(errorMsg || '网络异常');
      }
      return Promise.reject(error);
    }
  }

  // 快捷方法封装
  public get<T = any>(url: string, options?: RequestOptions) {
    return this.request<T>(url, { ...options, method: 'GET' });
  }

  public post<T = any>(url: string, data?: any, options?: RequestOptions) {
    return this.request<T>(url, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  public put<T = any>(url: string, data?: any, options?: RequestOptions) {
    return this.request<T>(url, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  public delete<T = any>(url: string, options?: RequestOptions) {
    return this.request<T>(url, { ...options, method: 'DELETE' });
  }
}

// 导出单例
export const http = new HttpRequest(BASE_URL);

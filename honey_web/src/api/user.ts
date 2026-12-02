import { http } from '@/utils/request';

// 定义返回的数据类型
interface UserInfo {
  id: number;
  name: string;
  email: string;
}

// 获取用户信息
export const getUserInfoApi = (id: number) => {
  return http.get<UserInfo>(`/user/info`, { params: { id } });
};

// 用户登录
export const loginApi = (data: { username: string; password: string }) => {
  return http.post<{ token: string }>('/auth/login', data);
};

import type { ApiResponse } from "@/types";
import type { User } from "../type";
import { API_ENDPOINTS } from "@/utils/constants";
import { apiClient } from "@/services";

export const userApiService = {
  getProfile: async (): Promise<ApiResponse<User>> => {
    const response = await apiClient.get(API_ENDPOINTS.USERS.PROFILE);
    return response.data;
  },
};
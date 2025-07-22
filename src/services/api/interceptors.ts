import { AxiosError, type AxiosInstance, type AxiosResponse } from 'axios';
// import { store } from '../../store';
// import { logout } from '../../store/slices/authSlice';
// import { showToast } from '../../store/slices/uiSlice';

export const setupInterceptors = (client: AxiosInstance): void => {
  // Request interceptor
  client.interceptors.request.use(
    (config) => {
    //   const token = store.getState().auth.token;
    //   if (token) {
    //     config.headers.Authorization = `Bearer ${token}`;
    //   }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor
  client.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    (error: AxiosError) => {
      // Handle authentication errors
      if (error.response?.status === 401) {
        // store.dispatch(logout());
        // store.dispatch(showToast({
        //   type: 'error',
        //   message: 'Your session has expired. Please login again.',
        // }));
      }
      
      // Handle server errors
      if (error.response?.status === 500) {
        // store.dispatch(showToast({
        //   type: 'error',
        //   message: 'An unexpected error occurred. Please try again later.',
        // }));
      }
      
      return Promise.reject(error);
    }
  );
};
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logout } from "../store/authSlice";
import { API_URLS } from "../utils/apiUrls";
import AsyncStorage from "@react-native-async-storage/async-storage";


const TIMEOUT_DURATION = 30000;


let toastCallback: ((message: string, type: 'success' | 'error' | 'warning' | 'info') => void) | null = null;

// Allow app to register a toast callback once
export const registerToastHandler = (callback: typeof toastCallback) => {
  toastCallback = callback;
};

export const onToastActionStatus = (
  message: string,
  type: 'success' | 'error' | 'warning' | 'info'
) => {
  if (toastCallback) {
    toastCallback(message, type);
  } else {
    console.warn("Toast handler not registered:", message);
  }
};

const baseQuery = fetchBaseQuery({
  baseUrl: API_URLS.BASE_URL,
  prepareHeaders: async (headers, { getState }) => {
    const token = (getState() as any)?.auth?.token;
    const asyncToken = await AsyncStorage.getItem("token");

    const finalToken = asyncToken ?? token;
    console.log('@@@@@@@ token in apiSlice ==========>>>>>>>>>>>>', finalToken);

    if (finalToken) {
      headers.set("Authorization", `Bearer ${finalToken}`);
    }
    return headers;
  },
});



const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => {
      reject({
        status: 'TIMEOUT',
        data: { message: 'Request timed out, Please try again' },
      });
    }, TIMEOUT_DURATION)
  );

  try {
    const result = await Promise.race([
      baseQuery(args, api, extraOptions),
      timeout,
    ]);

    console.log('@@@@@@@@ Raw response body =====>>>>>>>>>>>', result);

    if ('error' in result && result.error) {
      handleApiError(result.error, api);
    }

    return result;
  } catch (error: any) {
    console.error('Request error (with timeout):', error);
    handleApiError(error, api);
    return {
      error: {
        status: error.status || 'UNKNOWN_ERROR',
        data: error.data || { message: 'An unexpected error occurred' },
      },
    };
  }
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ['InformationSharing'],
  endpoints: () => ({}),
});



/**
 * Centralized error handler
 */
const handleApiError = (error: any, api: any) => {
  const status = error?.status;
  const message = error?.data?.message || "An unexpected error occurred";

  switch (status) {
    case 'TIMEOUT':
      onToastActionStatus(message, 'error');
      break;

    case 400:
      onToastActionStatus(message || "Bad request", 'error');
      break;

    case 401:
      api.dispatch(logout());
      onToastActionStatus("Your session has expired. Please log in again.", 'error');
      break;

    case 403:
      onToastActionStatus("You do not have permission to perform this action.", 'error');
      break;

    case 404:
      onToastActionStatus("Requested resource not found.", 'warning');
      break;

    case 500:
      onToastActionStatus("Server error, please try again later.", 'error');
      break;

    default:
      onToastActionStatus(message, 'error');
      break;
  }
};
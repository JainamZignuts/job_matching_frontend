/**
 * This file use to call api and gave you responce of that api and it's take following params
 * It takes in an endpoint, data, id, and params, and returns a response
 * @param endpoint - This is the endpoint object that we created in the previous step.
 * @param data - The data to be sent to the server.
 * @param id - The id of the resource you want to fetch.
 * @param params - This is the object that contains the query parameters.
 * @returns An object with a data property that has an error property and a data property.
 */

import toast from "react-hot-toast";

//constants and functions
import {
  clearTokenCookie,
  convertObjToQueryString,
  getCookie,
} from "../utils/utils";
import { toastErrorMessage } from "../constant/message";
import { BASE_URL, USER_TOKEN_COOKIES_KEY } from "../constant/appConstants";

//components
import { axiosInstance } from "./apiInterceptors";

/**
 * The `api` function is an asynchronous function that makes HTTP requests to an API endpoint and
 * handles error responses and toast notifications.
 */
export const api = async ({
  endpoint,
  payloadData: data,
  id = null,
  params = null,
  dynamicMessage = null,
  customToken = null,
}: any) => {
  const {
    method,
    isMultipart,
    url,
    showToast,
    ToastMessages,
    responseType,
    successMsgHide,
  } = endpoint;
  let res = null;

  let token = customToken ? customToken : getCookie(USER_TOKEN_COOKIES_KEY);

  try {
    console.log('BASE_URL: ', BASE_URL);
    console.log('url: ', url);
    let obj: any = {
      data,
      method: method,
      headers: {
        "Content-Type": isMultipart
          ? "multipart/form-data"
          : "application/json",
      },
      url: `${BASE_URL}${url}${id ? id : ""}${
        params ? convertObjToQueryString(params) : ""
      }`,
    };
    if (method === "GET" && data && typeof data === "string") {
      obj.url += data;
    }
    if (method === "POST") {
      if (!data) data = {};
    }

    if (customToken) {
      obj.headers["Authorization"] = `${token}`;
    } else {
      obj.headers["Authorization"] = `Bearer ${token}`;
    }

    if (responseType) {
      obj.responseType = responseType;
    }

    console.log('obj: ', obj);
    res = await axiosInstance(obj);
  } catch (err: any) {
    res = err.response;
    const { status } = res?.data || {};

    try {
      showToast &&
        toast.error(
          getErrorToastMessage(
            ToastMessages,
            res?.data?.errorCode || status,
            toastErrorMessage.INTERNAL_SERVER_ERROR,
            res?.data?.message,
          ),
        );
      if (status === 401 || status === 403) {
        clearTokenCookie(USER_TOKEN_COOKIES_KEY);
        window.location.replace(`${import.meta.env.VITE_BASENAME || ""}/login`);
      }
      return {
        data: { error: true, data: res?.data?.data, message: res?.data?.message },
      };
    } catch (error) {
      return {
        data: { error: true, data: res?.data?.data, message: res?.data?.message },
      };
    }
  }
  if (res && res.data && !res.data.error && showToast && !successMsgHide)
    toast.success(
      getSuccessToastMessage(
        ToastMessages,
        res.data.errorCode || res.status,
        dynamicMessage,
        toastErrorMessage.INTERNAL_SERVER_ERROR,
        res.data.message,
      ),
    );
  return res;
};

const getSuccessToastMessage = (
  ToastMessages: any,
  errorCode: string,
  dynamicMessage: string | null,
  toastErrorMessage_INTERNAL_SERVER_ERROR: string,
  apiMessage?: string,
) => {
  if (ToastMessages && ToastMessages[`${errorCode}`]) {
    return dynamicMessage
      ? `${dynamicMessage} ${ToastMessages[`${errorCode}`]}`
      : ToastMessages[`${errorCode}`];
  }
  return apiMessage || toastErrorMessage_INTERNAL_SERVER_ERROR;
};

const getErrorToastMessage = (
  ToastMessages: any,
  errorCode: string,
  toastErrorMessage_INTERNAL_SERVER_ERROR: string,
  apiMessage?: string,
) => {
  if (ToastMessages && ToastMessages[`${errorCode}`]) {
    return ToastMessages[`${errorCode}`];
  }
  return apiMessage || toastErrorMessage_INTERNAL_SERVER_ERROR;
};

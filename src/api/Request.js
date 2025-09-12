import _ from 'lodash';
import axios from 'axios';
import NetInfo from '@react-native-community/netinfo';
import {Alert} from 'react-native';
import {showToastMessage} from '../utils/CommonUtils';
import StorageService from '../utils/StorageService';
import apiConfigs from './apiConfig';
/**
 * api call module Request class
 */
export default class Request {
  /**
   * Header for Api calls
   */

  static getLanguage = async () => {
    let language = await StorageService.getItem(
      StorageService.STORAGE_KEYS.LANGUAGE,
    );
    return language;
  };
  static getHeaders = async () => {
    const token = await this.getToken();
    return {
      Accept: '*/*',
      // 'Accept-Encoding': 'gzip, deflate, br',
      Authorization: token ? `Bearer ${token}` : '',
      // Connection: 'keep-alive',
      'Content-Type': 'application/json',
      // 'User-Agent': 'PostmanRuntime/7.45.0',
      // language: 'en',
    };
  };

  static getHeaderForRefreshToken = async () => {
    const token = await this.getToken();
    return {
      Accept: '*/*',
      'Accept-Encoding': 'gzip, deflate, br',
      Authorization: token ? `Bearer ${token}` : '',
      Connection: 'keep-alive',
      'Content-Type': 'application/json',
      'User-Agent': 'PostmanRuntime/7.45.0',
      language: 'en',
      token: token || apiConfigs.default_auth_token,
    };
  };

  /**Gets the User Auth token */
  static getToken = async () => {
    const authToken = await StorageService.getItem(
      StorageService.STORAGE_KEYS.AUTH_TOKEN,
    );
    if (authToken) {
      return authToken;
    } else {
      return apiConfigs.default_auth_token;
    }
  };

  /**Sets the User Auth token */
  static setToken = async token => {
    return await StorageService.saveItem(
      StorageService.STORAGE_KEYS.AUTH_TOKEN,
      token,
    );
  };

  /**Set the device token */
  static setDeviceToken = async token => {
    return await StorageService.saveItem(
      StorageService.STORAGE_KEYS.DEVICE_TOKEN,
      token,
    );
  };

  /**Get the device token */
  static getDeviceToken = async () => {
    const deviceToken = await StorageService.getItem(
      StorageService.STORAGE_KEYS.DEVICE_TOKEN,
    );
    return deviceToken;
  };

  /**
   * Check Internet Connectivity Status
   */
  static checkNetInfo = async () => {
    const state = await NetInfo.fetch();
    return state.isConnected;
  };

  /**
   *
   * @param {*} promise
   * Time Out method
   */
  static timeOut = promise => {
    return new Promise((resolve, reject) => {
      const timerId = setTimeout(() => {
        reject({
          message: 'timeoutMessage',
          status: apiConfigs.TIMEOUT,
          timerId,
        });
      }, 120 * 1000);
      promise.then(resolve, reject);
    });
  };

  /**action for update user auth token */
  static updateAuthToken = async (endpoint, params) => {
    try {
      const refreshTokenHeaders = await this.getHeaderForRefreshToken();
      const tokenData = await this.getToken();
      const result = await Request.post('auth/refresh-token', {token: tokenData});
      console.log('Refresh token result-->', result);

      if (result && result.token ) {
        await this.setToken(result.token);
        return await this.buildRequest(endpoint, params);
      } else {
        console.log('No new token received from refresh token API');
        return {
          success: false,
          error: true,
          message: 'Failed to refresh authentication token',
          status: 401,
        };
      }
    } catch (error) {
      console.log('Error refreshing token-->', error);
      return {
        success: false,
        error: true,
        message: 'Failed to refresh authentication token',
        status: 401,
      };
    }
  };

  /**
   *
   * @param {*} endpoint
   * @param {*} params
   * @param {*} options
   * Application related  Api request will be perform(Call) from here
   */
  static buildRequest = async (endpoint, params = {}, options = undefined) => {
    let headers;
    if (options && options.headers) {
      // Use custom headers if provided, but preserve Authorization and other auth headers
      const baseHeaders = await this.getHeaders();
      headers = {
        ...baseHeaders,
        ...options.headers,
      };
      // Ensure Authorization header is preserved if not in custom headers
      if (!options.headers.Authorization && baseHeaders.Authorization) {
        headers.Authorization = baseHeaders.Authorization;
      }
    } else {
      headers =
        endpoint === 'refreshToken'
          ? await this.getHeaderForRefreshToken()
          : await this.getHeaders();
    }
    console.log('headers', headers);
    if ((await this.checkNetInfo()) === false) {
      return false;
    }
    // const source = axios.CancelToken.source();
    // const request = {endpoint, params: params.params || params.data};
    try {
      console.log('%c REQUEST::', 'background: #222; color: #bada55', {
        url: `${apiConfigs.LOCAL_SERVER_API_URL}/${endpoint}`,
        ...params,
      });
      const response = await this.timeOut(
        axios({
          url: `${apiConfigs.LOCAL_SERVER_API_URL}/${endpoint}`,
          headers,
          ...params,
        }),
      );
      console.log('responseresponseresponse', response);
      const result = response.data;
      console.log('Result----->', result);
      return this.checkValidatinoResponse(response, endpoint, params);
    } catch (error) {
      console.log('Error ---> ', error);
      console.log('Error -JSON--> ', JSON.stringify(error));
      console.log('Error -JSON--> ', error.code);
      // Alert.alert(CONSTANTS.AppName, error);
      if (error) {
        /**
         * 111 TimeOut Error
         */
        console.log('errorerror', error);

        if (error.status == apiConfigs.TIMEOUT) {
          Alert.alert('Request time out');
          clearTimeout(error.timerId);
          return false;
        } else if (
          error.message == 'Network Error' ||
          error.message == 'Network error'
        ) {
          // Alert.alert("network issue")
          // Alert.alert(commonText.netTitle, commonText.networkErrorMessage)
          return false;
        } else {
          /**
           * Handle Axios errors with proper error message extraction
           */
          let errorMessage = 'Something went wrong. Please try again.';
          let errorMessages = []; // Array to store multiple error messages

          console.log(
            'error.response.dataerror.response.data',
            error.response?.data,
          );

          // Check for authentication error and attempt token refresh
          if (error?.response && error?.response?.data) {
            const errorData = error.response.data;
            const isAuthError =
              errorData.error === 'Please authenticate.' ||
              errorData.message === 'Please authenticate.' ||
              error.response.status === 401;

            if (isAuthError && endpoint !== 'auth/refresh-token') {
              console.log(
                'Authentication error detected, attempting token refresh...',
              );
              return await this.updateAuthToken(endpoint, params);
            }
          }

          // Check if it's an Axios error with response data
          if (error.response && error.response.data) {
            // Handle multiple validation errors (array of error objects)
            if (
              error.response.data.errors &&
              Array.isArray(error.response.data.errors)
            ) {
              errorMessages = error.response.data.errors.map(
                err => err.message || err,
              );
              errorMessage = errorMessages.join('\n'); // Join multiple errors with newlines
            }
            // Handle single error object
            else if (error.response.data.error) {
              errorMessage = error.response.data.error;
            }
            // Handle single message
            else if (error.response.data.message) {
              errorMessage = error.response.data.message;
            }
            // Handle string response
            else if (typeof error.response.data === 'string') {
              errorMessage = error.response.data;
            }
          } else if (error.message) {
            errorMessage = error.message;
          }

          // Return error object with message for proper handling in screens
          return {
            success: false,
            error: true,
            message: errorMessage,
            messages: errorMessages.length > 0 ? errorMessages : [errorMessage], // Include individual messages
            status: error.response?.status || 500,
          };
        }
      }
      // return this.checkValidatinoResponse(response, endpoint, params);
    }
  };

  /**
   *
   * @param {*} response
   * check validation of response return values
   */
  static checkValidatinoResponse = async (response, endpoint, params) => {
    const result = response.data;

    /**
     * 500 Server Error
     */
    if (result.code == apiConfigs.SERVERERRORCODE) {
      // showSimpleAlert(commonText.serverErrorMessage)
      Alert.alert('Server error message');
      return false;
    }

    /**
     * 404 Not Found Error
     */
    if (result.code == apiConfigs.NOTFOUNDCODE) {
      if (result.code == 0 && result.message) {
        Alert.alert(result.message);
        // showSimpleAlert(result.message)
      }
    }

    /**
     * 401 Token Expire Error
     */
    if (result.code === apiConfigs.TOKENEXPIRECODE) {
      return await this.updateAuthToken(endpoint, params);
    }

    /**
     * Handle lower app version for Update App.
     */
    if (result.code === apiConfigs.LOWER_APP_VERSION_CODE) {
      // return await handleLowerAppVersion(result.message);
    }

    return result;
  };

  /**
   *
   * @param {*} endpoint
   * @param {*} params
   * @param {*} options
   * GET method related api calls Start from here
   */
  static get = async (endpoint, params) =>
    this.buildRequest(endpoint, {method: 'GET', params: params});

  /**
   *
   * @param {*} endpoint
   * @param {*} params
   * @param {*} options
   * POST method related api calls Start from here
   */
  static post = async (endpoint, params, options = undefined) =>
    this.buildRequest(endpoint, {method: 'POST', data: params}, options);

  static PATCH = async (endpoint, params, options = undefined) =>
    this.buildRequest(endpoint, {method: 'PATCH', data: params}, options);
  /**
   *
   * @param {*} endpoint
   * @param {*} params
   * @param {*} options
   * PUT method related api calls Start from here
   */
  static put = (endpoint, params, options = undefined) =>
    this.buildRequest(endpoint, {method: 'PUT', data: params}, options);

  /**
   *
   * @param {*} endpoint
   * @param {*} params
   * @param {*} options
   * DELETE method related api calls Start from here
   */
  static deleteRequest = (endpoint, params = {}, options = undefined) =>
    this.buildRequest(endpoint, {method: 'DELETE', data: params}, options);
}

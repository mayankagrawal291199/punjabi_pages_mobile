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
      refreshtoken:
        'FKDFJSDLFJSDLFJSDLFJSDjmLVF6G9Aarypa9y5AhG3JpwQXanNRWBgaaTfU3dQY',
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
    const result = await Request.post('refreshToken');
    console.log('Reuslt-->', result);
    await this.setToken(result.data.new_token);
    return await this.buildRequest(endpoint, params);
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
    const source = axios.CancelToken.source();
    const request = {endpoint, params: params.params || params.data};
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
      console.log('response', response);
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
           * Handle Unexpected errors
           */
          // alert("Something went wrong")
          // showSimpleAlert(commonText.somethingWrongText);
          return false;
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

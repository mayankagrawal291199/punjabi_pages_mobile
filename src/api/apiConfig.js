import { Platform } from "react-native";
import DeviceInfo from 'react-native-device-info';
import constants from "../common/constant";
/**
 * Error code found in app
 */
const errorCodes = {
   TIMEOUT: "111",
   NOTFOUNDCODE: 404,
   SERVERERRORCODE: 500,
   TOKENEXPIRECODE: 401,
   BLOCK_USER_CODE_BY_ADMIN: 403,
   LOWER_APP_VERSION_CODE: 304,
}

/**
 * api header related data
 */

const apiHeaderData = {
   android_app_version: DeviceInfo.getVersion() ? DeviceInfo.getVersion() : '1.0.0',
   device_type: constants.isIOS ? "1" : "0",
   os: DeviceInfo.getSystemVersion(),
   ios_app_version: DeviceInfo.getVersion() ? DeviceInfo.getVersion() : '1.0.0',
   language: "en",
   
   device_id: DeviceInfo.getUniqueId(),
   default_auth_token: "@#Slsjpoq$S1o08#MnbAiB%UVUV&Y*5EU@exS1o!08L9TSlsjpo#FKDFJSDLFJSDLFJSDLFJSDQY",
   refresh_token: "FKDFJSDLFJSDLFJSDLFJSDjmLVF6G9Aarypa9y5AhG3JpwQXanNRWBgaaTfU3dQY"
}

/**
 * all url used in app
 */

const apiUrl = {
   LOCAL_SERVER_API_URL: "https://server.punjabipages.com.au/api",
}
// https://server.punjabipages.com.au/api/auth/refresh-token
/**
 * api related configuration set
 */
const apiConfigs = {
   ...errorCodes,
   ...apiUrl,
   ...apiHeaderData,
}

export default apiConfigs;
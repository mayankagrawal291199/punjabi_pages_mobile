import SecureStorage, {STORAGE_KEYS} from './storage';

/**
 * Authentication Utility Functions
 * Handles authentication-related operations for the PunjabiPages app
 */

/**
 * Check if user is currently logged in
 * @returns {Promise<boolean>} True if user is logged in, false otherwise
 */
export const isUserLoggedIn = async () => {
  try {
    const token = await SecureStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    const userData = await SecureStorage.getObject(STORAGE_KEYS.USER_DATA);

    // User is logged in if both token and user data exist
    return !!(token && userData);
  } catch (error) {
    console.error('Error checking login status:', error);
    return false;
  }
};

/**
 * Get current user data
 * @returns {Promise<Object|null>} User data object or null if not logged in
 */
export const getCurrentUser = async () => {
  try {
    return await SecureStorage.getObject(STORAGE_KEYS.USER_DATA);
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

/**
 * Get current authentication token
 * @returns {Promise<string|null>} Authentication token or null if not logged in
 */
export const getAuthToken = async () => {
  try {
    return await SecureStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch (error) {
    console.error('Error getting auth token:', error);
    return null;
  }
};

/**
 * Logout user by clearing stored authentication data
 * @returns {Promise<void>}
 */
export const logoutUser = async () => {
  try {
    await SecureStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    await SecureStorage.removeItem(STORAGE_KEYS.USER_DATA);
  } catch (error) {
    console.error('Error during logout:', error);
    throw error;
  }
};

/**
 * Store authentication data after successful login
 * @param {string} token - Authentication token
 * @param {Object} userData - User data object
 * @returns {Promise<void>}
 */
export const storeAuthData = async (token, userData) => {
  try {
    await SecureStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    await SecureStorage.setObject(STORAGE_KEYS.USER_DATA, userData);
  } catch (error) {
    console.error('Error storing auth data:', error);
    throw error;
  }
};

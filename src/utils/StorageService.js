import EncryptedStorage from 'react-native-encrypted-storage';
// import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage Service for PunjabiPages App
 * Provides secure storage operations with fallback to AsyncStorage
 */

// Check if EncryptedStorage is available
const isEncryptedStorageAvailable = () => {
  try {
    return EncryptedStorage && typeof EncryptedStorage.setItem === 'function';
  } catch (error) {
    return false;
  }
};

class StorageService {
  static STORAGE_KEYS = {
    AUTH_TOKEN: '@punjabi_pages_auth_token',
    USER_DETAILS: '@punjabi_pages_user_details',
    DEVICE_TOKEN: '@punjabi_pages_device_token',
    THEME: '@punjabi_pages_theme',
    USER_PREFERENCES: '@punjabi_pages_user_preferences',
    FAVORITES: '@punjabi_pages_favorites',
    SEARCH_HISTORY: '@punjabi_pages_search_history',
  };

  /**
   * Store a value securely
   * @param {string} key - Storage key
   * @param {string} value - Value to store
   */
  static async saveItem(key, value) {
    try {
      if (isEncryptedStorageAvailable()) {
        await EncryptedStorage.setItem(key, value);
      } else {
        await EncryptedStorage.setItem(key, value);
      }
    } catch (error) {
      console.error(`Error storing item with key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Retrieve a value securely
   * @param {string} key - Storage key
   * @returns {Promise<string|null>} The stored value or null if not found
   */
  static async getItem(key) {
    try {
      if (isEncryptedStorageAvailable()) {
        return await EncryptedStorage.getItem(key);
      } else {
        return await EncryptedStorage.getItem(key);
      }
    } catch (error) {
      console.error(`Error retrieving item with key ${key}:`, error);
      return null;
    }
  }

  /**
   * Remove a value securely
   * @param {string} key - Storage key
   */
  static async removeItem(key) {
    try {
      if (isEncryptedStorageAvailable()) {
        await EncryptedStorage.removeItem(key);
      } else {
        await AsyncStorage.removeItem(key);
      }
    } catch (error) {
      console.error(`Error removing item with key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Clear all stored values
   */
  static async clear() {
    try {
      if (isEncryptedStorageAvailable()) {
        await EncryptedStorage.clear();
      } else {
        await EncryptedStorage.clear();
      }
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }

  /**
   * Store an object as JSON
   * @param {string} key - Storage key
   * @param {any} value - Object to store
   */
  static async saveObject(key, value) {
    try {
      const jsonValue = JSON.stringify(value);
      await this.saveItem(key, jsonValue);
    } catch (error) {
      console.error(`Error storing object with key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Retrieve an object from JSON
   * @param {string} key - Storage key
   * @returns {Promise<any|null>} The parsed object or null if not found
   */
  static async getObject(key) {
    try {
      const jsonValue = await this.getItem(key);
      return jsonValue ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error retrieving object with key ${key}:`, error);
      return null;
    }
  }
}

export default StorageService;

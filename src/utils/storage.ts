import EncryptedStorage from 'react-native-encrypted-storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Encrypted Storage Utility
 * Provides secure storage operations for the PunjabiPages app
 * Falls back to AsyncStorage if EncryptedStorage is not available
 */

// Check if EncryptedStorage is available
const isEncryptedStorageAvailable = () => {
  try {
    return EncryptedStorage && typeof EncryptedStorage.setItem === 'function';
  } catch (error) {
    return false;
  }
};

export class SecureStorage {
  /**
   * Store a value securely
   * @param key - Storage key
   * @param value - Value to store
   */
  static async setItem(key: string, value: string): Promise<void> {
    try {
      if (isEncryptedStorageAvailable()) {
        await EncryptedStorage.setItem(key, value);
      } else {
        await AsyncStorage.setItem(key, value);
      }
    } catch (error) {
      console.error(`Error storing item with key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Retrieve a value securely
   * @param key - Storage key
   * @returns The stored value or null if not found
   */
  static async getItem(key: string): Promise<string | null> {
    try {
      if (isEncryptedStorageAvailable()) {
        return await EncryptedStorage.getItem(key);
      } else {
        return await AsyncStorage.getItem(key);
      }
    } catch (error) {
      console.error(`Error retrieving item with key ${key}:`, error);
      return null;
    }
  }

  /**
   * Remove a value securely
   * @param key - Storage key
   */
  static async removeItem(key: string): Promise<void> {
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
  static async clear(): Promise<void> {
    try {
      if (isEncryptedStorageAvailable()) {
        await EncryptedStorage.clear();
      } else {
        await AsyncStorage.clear();
      }
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  }

  /**
   * Store an object as JSON
   * @param key - Storage key
   * @param value - Object to store
   */
  static async setObject(key: string, value: any): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await this.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Error storing object with key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Retrieve an object from JSON
   * @param key - Storage key
   * @returns The parsed object or null if not found
   */
  static async getObject(key: string): Promise<any | null> {
    try {
      const jsonValue = await this.getItem(key);
      return jsonValue ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error retrieving object with key ${key}:`, error);
      return null;
    }
  }
}

// Storage keys used throughout the app
export const STORAGE_KEYS = {
  THEME: '@punjabi_pages_theme',
  USER_PREFERENCES: '@punjabi_pages_user_preferences',
  AUTH_TOKEN: '@punjabi_pages_auth_token',
  USER_DATA: '@punjabi_pages_user_data',
  FAVORITES: '@punjabi_pages_favorites',
  SEARCH_HISTORY: '@punjabi_pages_search_history',
} as const;

export default SecureStorage; 
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { SecureStorage, STORAGE_KEYS } from '../utils/storage';

const StorageTest: React.FC = () => {
  const [testValue, setTestValue] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const testStorage = async () => {
    setIsLoading(true);
    try {
      // Test storing a value
      const testData = `Test data: ${new Date().toISOString()}`;
      await SecureStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, testData);
      
      // Test retrieving the value
      const retrievedData = await SecureStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
      
      if (retrievedData === testData) {
        setTestValue(retrievedData);
        Alert.alert('Success', 'Encrypted storage is working correctly!');
      } else {
        Alert.alert('Error', 'Storage test failed - data mismatch');
      }
    } catch (error) {
      console.error('Storage test error:', error);
      Alert.alert('Error', `Storage test failed: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  const clearStorage = async () => {
    try {
      await SecureStorage.removeItem(STORAGE_KEYS.USER_PREFERENCES);
      setTestValue('');
      Alert.alert('Success', 'Storage cleared successfully!');
    } catch (error) {
      console.error('Clear storage error:', error);
      Alert.alert('Error', `Failed to clear storage: ${error}`);
    }
  };

  useEffect(() => {
    // Load any existing test data on component mount
    const loadTestData = async () => {
      try {
        const data = await SecureStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
        if (data) {
          setTestValue(data);
        }
      } catch (error) {
        console.error('Load test data error:', error);
      }
    };
    
    loadTestData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Encrypted Storage Test</Text>
      
      <TouchableOpacity 
        style={[styles.button, isLoading && styles.buttonDisabled]} 
        onPress={testStorage}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>
          {isLoading ? 'Testing...' : 'Test Storage'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.button} onPress={clearStorage}>
        <Text style={styles.buttonText}>Clear Storage</Text>
      </TouchableOpacity>
      
      {testValue ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Stored Value:</Text>
          <Text style={styles.resultText}>{testValue}</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    margin: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  button: {
    backgroundColor: '#FF6B35',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#666',
  },
  resultText: {
    fontSize: 12,
    color: '#333',
    fontFamily: 'monospace',
  },
});

export default StorageTest; 
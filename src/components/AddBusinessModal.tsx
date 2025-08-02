import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Animated,
  Easing,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, SHADOWS, ANIMATIONS, TYPESIZES } from '../constants/theme';
import Request from '../api/Request';

interface AddBusinessModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (businessData: BusinessFormData) => void;
}

interface BusinessFormData {
  name: string;
  category: string;
  subcategory: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  description: string;
}

interface Category {
  category: string;
  subcategories: string[];
}

interface CategoriesResponse {
  success: boolean;
  data: {
    categories: Category[];
  };
}

// Categories will be loaded from API

export const AddBusinessModal: React.FC<AddBusinessModalProps> = ({
  visible,
  onClose,
  onSubmit,
}) => {
  const [formData, setFormData] = useState<BusinessFormData>({
    name: '',
    category: '',
    subcategory: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    description: '',
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showSubcategoryDropdown, setShowSubcategoryDropdown] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  // Fetch categories from API
  const fetchCategories = async () => {
    setIsLoadingCategories(true);
    try {
      const response = await Request.get('businesses/categories');
      console.log('Categories response:', response);
      
      if (response && response.success && response.data && response.data.categories) {
        setCategories(response.data.categories);
      } else {
        console.error('Invalid categories response:', response);
        Alert.alert('Error', 'Failed to load categories. Please try again.');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      Alert.alert('Error', 'Failed to load categories. Please try again.');
    } finally {
      setIsLoadingCategories(false);
    }
  };

  useEffect(() => {
    if (visible) {
      const entranceAnimation = Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: ANIMATIONS.normal,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: ANIMATIONS.slow,
          easing: Easing.out(Easing.back(1.2)),
          useNativeDriver: true,
        }),
      ]);

      entranceAnimation.start();
      
      // Fetch categories when modal opens
      fetchCategories();
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(50);
      scaleAnim.setValue(0.8);
      // Reset form when modal closes
      setFormData({
        name: '',
        category: '',
        subcategory: '',
        address: '',
        phone: '',
        email: '',
        website: '',
        description: '',
      });
      setShowCategoryDropdown(false);
      setShowSubcategoryDropdown(false);
    }
  }, [visible]);

  const updateFormData = (field: keyof BusinessFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    const { name, category, subcategory, address } = formData;
    
    if (!name.trim()) {
      Alert.alert('Validation Error', 'Business name is required');
      return false;
    }
    if (!category.trim()) {
      Alert.alert('Validation Error', 'Please select a category');
      return false;
    }
    if (!subcategory.trim()) {
      Alert.alert('Validation Error', 'Please select a subcategory');
      return false;
    }
    if (!address.trim()) {
      Alert.alert('Validation Error', 'Business address is required');
      return false;
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmit(formData);
      Alert.alert('Success', 'Business submitted successfully! It will be reviewed and added to the directory.', [
        { text: 'OK', onPress: onClose }
      ]);
    }, 2000);
  };

  const handleCategorySelect = (category: string) => {
    updateFormData('category', category);
    updateFormData('subcategory', ''); // Reset subcategory when category changes
    setShowCategoryDropdown(false);
    setShowSubcategoryDropdown(false);
  };

  const handleSubcategorySelect = (subcategory: string) => {
    updateFormData('subcategory', subcategory);
    setShowSubcategoryDropdown(false);
  };

  const getSelectedCategorySubcategories = () => {
    const selectedCategory = categories.find(cat => cat.category === formData.category);
    return selectedCategory ? selectedCategory.subcategories : [];
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView 
          style={styles.container}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <Animated.View
            style={[
              styles.modalContainer,
              {
                opacity: fadeAnim,
                transform: [
                  { scale: scaleAnim },
                  { translateY: slideAnim },
                ],
              },
            ]}
          >
            {/* Header */}
            <LinearGradient
              colors={COLORS.gradientPrimary}
              style={styles.header}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <View style={styles.headerContent}>
                <Text style={styles.headerTitle}>Add New Business</Text>
                <Text style={styles.headerSubtitle}>
                  Help grow the Punjabi community directory
                </Text>
              </View>
              <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                <Icon name="close" size={SIZES.iconLarge} color={COLORS.white} />
              </TouchableOpacity>
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
              {/* Business Name */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Business Name <Text style={styles.required}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <Icon name="business" size={SIZES.iconMedium} color={COLORS.gray} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter business name"
                    placeholderTextColor={COLORS.gray}
                    value={formData.name}
                    onChangeText={(value) => updateFormData('name', value)}
                  />
                </View>
              </View>

              {/* Category */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Category <Text style={styles.required}>*</Text>
                </Text>
                <TouchableOpacity
                  style={styles.inputContainer}
                  onPress={() => setShowCategoryDropdown(!showCategoryDropdown)}
                  disabled={isLoadingCategories}
                >
                  <Icon name="category" size={SIZES.iconMedium} color={COLORS.gray} style={styles.inputIcon} />
                  <Text style={[styles.textInput, !formData.category && styles.placeholder]}>
                    {isLoadingCategories ? 'Loading categories...' : (formData.category || 'Select a category')}
                  </Text>
                  <Icon 
                    name={showCategoryDropdown ? "keyboard-arrow-up" : "keyboard-arrow-down"} 
                    size={SIZES.iconMedium} 
                    color={COLORS.gray} 
                  />
                </TouchableOpacity>
                
                {showCategoryDropdown && (
                  <View style={styles.dropdown}>
                    {categories.map((category) => (
                      <TouchableOpacity
                        key={category.category}
                        style={styles.dropdownItem}
                        onPress={() => handleCategorySelect(category.category)}
                      >
                        <Text style={styles.dropdownText}>{category.category}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>

              {/* Subcategory */}
              {formData.category && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>
                    Subcategory <Text style={styles.required}>*</Text>
                  </Text>
                  <TouchableOpacity
                    style={styles.inputContainer}
                    onPress={() => setShowSubcategoryDropdown(!showSubcategoryDropdown)}
                  >
                    <Icon name="subdirectory-arrow-right" size={SIZES.iconMedium} color={COLORS.gray} style={styles.inputIcon} />
                    <Text style={[styles.textInput, !formData.subcategory && styles.placeholder]}>
                      {formData.subcategory || 'Select a subcategory'}
                    </Text>
                    <Icon 
                      name={showSubcategoryDropdown ? "keyboard-arrow-up" : "keyboard-arrow-down"} 
                      size={SIZES.iconMedium} 
                      color={COLORS.gray} 
                    />
                  </TouchableOpacity>
                  
                  {showSubcategoryDropdown && (
                    <View style={styles.dropdown}>
                      {getSelectedCategorySubcategories().map((subcategory) => (
                        <TouchableOpacity
                          key={subcategory}
                          style={styles.dropdownItem}
                          onPress={() => handleSubcategorySelect(subcategory)}
                        >
                          <Text style={styles.dropdownText}>{subcategory}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </View>
              )}

              {/* Address */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Address <Text style={styles.required}>*</Text>
                </Text>
                <View style={styles.inputContainer}>
                  <Icon name="location-on" size={SIZES.iconMedium} color={COLORS.gray} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter business address"
                    placeholderTextColor={COLORS.gray}
                    value={formData.address}
                    onChangeText={(value) => updateFormData('address', value)}
                    multiline
                  />
                </View>
              </View>

              {/* Phone */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <View style={styles.inputContainer}>
                  <Icon name="phone" size={SIZES.iconMedium} color={COLORS.gray} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="+61 4XX XXX XXX"
                    placeholderTextColor={COLORS.gray}
                    value={formData.phone}
                    onChangeText={(value) => updateFormData('phone', value)}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              {/* Email */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email</Text>
                <View style={styles.inputContainer}>
                  <Icon name="email" size={SIZES.iconMedium} color={COLORS.gray} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="business@example.com"
                    placeholderTextColor={COLORS.gray}
                    value={formData.email}
                    onChangeText={(value) => updateFormData('email', value)}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Website */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Website</Text>
                <View style={styles.inputContainer}>
                  <Icon name="language" size={SIZES.iconMedium} color={COLORS.gray} style={styles.inputIcon} />
                  <TextInput
                    style={styles.textInput}
                    placeholder="www.business.com"
                    placeholderTextColor={COLORS.gray}
                    value={formData.website}
                    onChangeText={(value) => updateFormData('website', value)}
                    keyboardType="url"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              {/* Description */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Description</Text>
                <View style={[styles.inputContainer, styles.textAreaContainer]}>
                  <Icon name="description" size={SIZES.iconMedium} color={COLORS.gray} style={styles.inputIcon} />
                  <TextInput
                    style={[styles.textInput, styles.textArea]}
                    placeholder="Tell us about your business..."
                    placeholderTextColor={COLORS.gray}
                    value={formData.description}
                    onChangeText={(value) => updateFormData('description', value)}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />
                </View>
              </View>

              {/* Submit Button */}
              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmit}
                disabled={isSubmitting}
              >
                <LinearGradient
                  colors={COLORS.gradientSecondary}
                  style={styles.submitButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  {isSubmitting ? (
                    <Animated.View style={styles.loadingContainer}>
                      <Animated.View style={styles.loadingSpinner} />
                      <Text style={styles.submitButtonText}>Submitting...</Text>
                    </Animated.View>
                  ) : (
                    <>
                      <Icon name="add-business" size={SIZES.iconMedium} color={COLORS.white} />
                      <Text style={styles.submitButtonText}>Submit Business</Text>
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              {/* Note */}
              <View style={styles.noteContainer}>
                <Icon name="info" size={SIZES.iconMedium} color={COLORS.info} />
                <Text style={styles.noteText}>
                  Your business will be reviewed by our team and added to the directory within 24-48 hours.
                </Text>
              </View>
            </ScrollView>
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: SIZES.large,
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusXL,
    maxHeight: '90%',
    ...SHADOWS.heavy,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.large,
    paddingHorizontal: SIZES.large,
    borderTopLeftRadius: SIZES.radiusXL,
    borderTopRightRadius: SIZES.radiusXL,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.base / 2,
  },
  headerSubtitle: {
    fontSize: SIZES.body2,
    color: COLORS.white,
    opacity: 0.9,
  },
  closeButton: {
    padding: SIZES.base,
  },
  content: {
    padding: SIZES.large,
    maxHeight: '85%',
  },
  inputGroup: {
    marginBottom: SIZES.large,
  },
  inputLabel: {
    fontSize: SIZES.body1,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.base,
  },
  required: {
    color: COLORS.error,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderRadius: SIZES.radiusMedium,
    paddingHorizontal: SIZES.medium,
    minHeight: SIZES.inputHeight,
  },
  textAreaContainer: {
    alignItems: 'flex-start',
    paddingTop: SIZES.medium,
  },
  inputIcon: {
    marginRight: SIZES.medium,
  },
  textInput: {
    flex: 1,
    fontSize: SIZES.body1,
    color: COLORS.text,
    paddingVertical: SIZES.medium,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  placeholder: {
    color: COLORS.gray,
  },
  dropdown: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusMedium,
    marginTop: SIZES.base,
    maxHeight: 200,
    ...SHADOWS.medium,
  },
  dropdownItem: {
    paddingHorizontal: SIZES.medium,
    paddingVertical: SIZES.medium,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  dropdownText: {
    fontSize: SIZES.body1,
    color: COLORS.text,
  },
  submitButton: {
    borderRadius: SIZES.radiusMedium,
    overflow: 'hidden',
    marginTop: SIZES.medium,
    marginBottom: SIZES.large,
  },
  submitButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
    gap: SIZES.base,
    minHeight: SIZES.buttonHeight,
  },
  submitButtonText: {
    fontSize: SIZES.h5,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingSpinner: {
    width: SIZES.iconMedium,
    height: SIZES.iconMedium,
    borderRadius: SIZES.iconMedium / 2,
    borderWidth: 2,
    borderColor: COLORS.white,
    borderTopColor: 'transparent',
    marginRight: SIZES.base,
  },
  noteContainer: {
    flexDirection: 'row',
    backgroundColor: `${COLORS.info}10`,
    borderRadius: SIZES.radiusMedium,
    padding: SIZES.medium,
    alignItems: 'flex-start',
    gap: SIZES.medium,
  },
  noteText: {
    flex: 1,
    fontSize: SIZES.body2,
    color: COLORS.info,
    lineHeight: 20,
  },
});

export default AddBusinessModal; 
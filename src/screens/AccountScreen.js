import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Animated,
  Modal,
  TextInput,
  Share,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {useNavigation} from '@react-navigation/native';
import {logoutUser, getCurrentUser} from '../utils/authUtils';
import Request from '../api/Request';
import SecureStorage, {STORAGE_KEYS} from '../utils/storage';

const MenuItemComponent = ({item, index}) => {
  const {theme} = useTheme();
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: 0,
      delay: index * 100,
      tension: 80,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View style={{transform: [{translateX: slideAnim}]}}>
      <TouchableOpacity
        style={styles.menuItem}
        onPress={item.onPress}
        activeOpacity={0.7}>
        <View style={styles.menuItemLeft}>
          <View
            style={[
              styles.menuIcon,
              {
                backgroundColor: item.isDanger
                  ? `${'#1867B2'}20`
                  : `${'#1867B2'}20`,
              },
            ]}>
            <Icon
              name={item.icon}
              size={20}
              color={item.isDanger ? '#1867B2' : '#1867B2'}
            />
          </View>
          <Text
            style={[
              styles.menuItemText,
              {color: item.isDanger ? theme.colors.error : theme.colors.text},
            ]}>
            {item.title}
          </Text>
        </View>
        <Icon
          name="chevron-right"
          size={24}
          color={theme.colors.textSecondary}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

const AccountScreen = () => {
  const {theme, isDarkMode, toggleTheme} = useTheme();
  const [userEmail, setUserEmail] = useState('user@punjabiPages.com');
  const [userName, setUserName] = useState('User');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const headerAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();

  // Load current user data
  useEffect(() => {
    const loadUserData = async () => {
      try {
        // Get user ID from storage
        const userDetails = await SecureStorage.getObject(
          STORAGE_KEYS.USER_DATA,
        );
        const userId = userDetails?.id || '6849a2e58c3a3b9adfc41748';

        // Call API to get user profile
        const response = await Request.get(`businesses/user/${userId}`);
        console.log('AccountScreen userData', response);

        // Check if response indicates an error
        if (response && response.error) {
          // Handle API error response
          Alert.alert(
            'Error',
            response.message ||
              'Failed to load user profile. Please try again.',
          );
          return;
        }

        if (response && response.success) {
          const userData = response.data;
          setUserEmail(userData.email || 'user@punjabiPages.com');
          setUserName(userData.name || 'User');
        } else {
          // Fallback to local storage data
          const userData = await getCurrentUser();
          if (userData) {
            setUserEmail(userData.email || 'user@punjabiPages.com');
            setUserName(userData.name || 'User');
          }
        }
      } catch (error) {
        console.error('Error loading user data:', error);
        // Fallback to local storage data
        try {
          const userData = await getCurrentUser();
          if (userData) {
            setUserEmail(userData.email || 'user@punjabiPages.com');
            setUserName(userData.name || 'User');
          }
        } catch (fallbackError) {
          console.error('Error loading fallback user data:', fallbackError);
        }
      }
    };

    loadUserData();
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleMenuPress = action => {
    switch (action) {
      case 'theme':
        toggleTheme();
        break;
      case 'list-business':
        navigation.navigate('ListMyBusiness');
        break;
      case 'personal-details':
        navigation.navigate('PersonalDetails');
        break;
      case 'location':
        navigation.navigate('MyLocation');
        break;
      // case 'listings':
      //   navigation.navigate('MyListings');
      //   break;
      case 'subscriptions':
        navigation.navigate('MySubscriptions');
        break;
      case 'leads':
        navigation.navigate('MyLeads');
        break;
      case 'favourites':
        navigation.navigate('Favourites');
        break;
      // case 'support':
      //   navigation.navigate('Support');
      //   break;
      case 'share':
        // Share.share
        Alert.alert('Share', 'Share the app with friends');
        break;
      case 'privacy':
        navigation.navigate('PrivacyPolicy');
        break;
      case 'terms':
        navigation.navigate('TermsConditions');
        break;
      case 'delete':
        setShowDeleteModal(true);
        break;
      case 'logout':
        Alert.alert('Log Out', 'Are you sure you want to log out?', [
          {text: 'Cancel', style: 'cancel'},
          {
            text: 'Log Out',
            style: 'destructive',
            onPress: async () => {
              try {
                await logoutUser();
                // Navigate back to login screen
                navigation.reset({
                  index: 0,
                  routes: [{name: 'LoginScreen'}],
                });
              } catch (error) {
                console.error('Error during logout:', error);
                Alert.alert('Error', 'Failed to log out. Please try again.');
              }
            },
          },
        ]);
        break;
      default:
        break;
    }
  };

  const handleDeleteAccount = async () => {
    if (!deletePassword.trim()) {
      Alert.alert('Error', 'Please enter your password');
      return;
    }

    setIsDeleting(true);
    try {
      const response = await Request.deleteRequest('auth/delete-account', {
        password: deletePassword,
      });

      // Check if response indicates an error
      if (response && response.error) {
        // Handle API error response
        Alert.alert(
          'Error',
          response.message || 'Failed to delete account. Please try again.',
        );
        return;
      }

      if (response && response.success) {
        Alert.alert(
          'Account Deleted',
          'Your account has been successfully deleted.',
          [
            {
              text: 'OK',
              onPress: async () => {
                try {
                  await logoutUser();
                  // Navigate back to login screen
                  navigation.reset({
                    index: 0,
                    routes: [{name: 'LoginScreen'}],
                  });
                } catch (error) {
                  console.error('Error during logout after deletion:', error);
                  navigation.reset({
                    index: 0,
                    routes: [{name: 'LoginScreen'}],
                  });
                }
              },
            },
          ],
        );
      } else {
        Alert.alert('Error', response?.message || 'Failed to delete account');
      }
    } catch (error) {
      console.error('Error deleting account:', error);
      Alert.alert('Error', 'Failed to delete account. Please try again.');
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
      setDeletePassword('');
    }
  };

  const businessMenuItems = [
    {
      id: '1',
      title: 'List My Business',
      icon: 'business',
      onPress: () => handleMenuPress('list-business'),
    },
    {
      id: '2',
      title: 'Personal Details',
      icon: 'person',
      onPress: () => handleMenuPress('personal-details'),
    },
    // {
    //   id: '3',
    //   title: 'My Location',
    //   icon: 'location-on',
    //   onPress: () => handleMenuPress('location'),
    // },
    // {
    //   id: '4',
    //   title: 'My Listings',
    //   icon: 'store',
    //   onPress: () => handleMenuPress('listings'),
    // },
    // {
    //   id: '5',
    //   title: 'My Subscriptions',
    //   icon: 'card-membership',
    //   onPress: () => handleMenuPress('subscriptions'),
    // },
    // {
    //   id: '6',
    //   title: 'My Leads',
    //   icon: 'trending-up',
    //   onPress: () => handleMenuPress('leads'),
    // },
    {
      id: '7',
      title: 'My Favourites',
      icon: 'favorite',
      onPress: () => handleMenuPress('favourites'),
    },
  ];

  const generalMenuItems = [
    {
      id: '8',
      title: `${isDarkMode ? 'Light' : 'Dark'} Theme`,
      icon: isDarkMode ? 'light-mode' : 'dark-mode',
      onPress: () => handleMenuPress('theme'),
    },
    // {
    //   id: '9',
    //   title: 'Support',
    //   icon: 'help',
    //   onPress: () => handleMenuPress('support'),
    // },
    {
      id: '10',
      title: 'Share PunjabiPages',
      icon: 'share',
      onPress: () => handleMenuPress('share'),
    },
    {
      id: '11',
      title: 'Privacy Policy',
      icon: 'privacy-tip',
      onPress: () => handleMenuPress('privacy'),
    },
    {
      id: '12',
      title: 'Terms & Conditions',
      icon: 'description',
      onPress: () => handleMenuPress('terms'),
    },
  ];

  const dangerMenuItems = [
    {
      id: '13',
      title: 'Delete Account',
      icon: 'delete',
      isDanger: true,
      onPress: () => handleMenuPress('delete'),
    },
    {
      id: '14',
      title: 'Log Out',
      icon: 'logout',
      isDanger: true,
      onPress: () => handleMenuPress('logout'),
    },
  ];

  const renderDeleteModal = () => (
    <Modal
      visible={showDeleteModal}
      transparent
      animationType="fade"
      onRequestClose={() => setShowDeleteModal(false)}>
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContainer,
            {backgroundColor: theme.colors.surface},
          ]}>
          <View style={styles.modalHeader}>
            <Icon name="warning" size={32} color={theme.colors.error} />
            <Text style={[styles.modalTitle, {color: theme.colors.textColor}]}>
              Delete Account
            </Text>
            <Text style={[styles.modalSubtitle, {color: theme.colors.primary}]}>
              This action cannot be undone. Please enter your password to
              confirm.
            </Text>
          </View>

          <View style={styles.modalBody}>
            <Text style={[styles.inputLabel, {color: theme.colors.text}]}>
              Password
            </Text>
            <TextInput
              style={[
                styles.passwordInput,
                {
                  backgroundColor: theme.colors.background,
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                },
              ]}
              placeholder="Enter your password"
              placeholderTextColor={theme.colors.textSecondary}
              value={deletePassword}
              onChangeText={setDeletePassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <View style={styles.modalActions}>
            <TouchableOpacity
              style={[styles.modalButton, styles.cancelButton]}
              onPress={() => {
                setShowDeleteModal(false);
                setDeletePassword('');
              }}
              disabled={isDeleting}>
              <Text
                style={[styles.modalButtonText, {color: theme.colors.text}]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.deleteButton]}
              onPress={handleDeleteAccount}
              disabled={isDeleting}>
              {isDeleting ? (
                <Text style={[styles.modalButtonText, {color: '#FFFFFF'}]}>
                  Deleting...
                </Text>
              ) : (
                <Text style={[styles.modalButtonText, {color: '#FFFFFF'}]}>
                  Delete Account
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      {/* Header */}
      <Animated.View style={{opacity: headerAnim}}>
        <LinearGradient
          colors={theme.colors.gradientPrimary}
          style={styles.header}>
          <View style={styles.profileSection}>
            <LinearGradient
              colors={theme.colors.gradientAccent}
              style={styles.avatarContainer}>
              <Icon name="person" size={32} color={theme.colors.textInverse} />
            </LinearGradient>
            <View style={styles.profileInfo}>
              <Text
                style={[styles.userName, {color: theme.colors.textInverse}]}>
                Welcome Back, {userName}!
              </Text>
              <Text
                style={[styles.userEmail, {color: theme.colors.textInverse}]}>
                {userEmail}
              </Text>
            </View>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Content */}
      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Business Management Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Business Management
            </Text>
            <View
              style={[
                styles.menuContainer,
                {backgroundColor: theme.colors.surface},
              ]}>
              {businessMenuItems.map((item, index) => (
                <MenuItemComponent key={item.id} item={item} index={index} />
              ))}
            </View>
          </View>

          {/* General Settings Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              General Settings
            </Text>
            <View
              style={[
                styles.menuContainer,
                {backgroundColor: theme.colors.surface},
              ]}>
              {generalMenuItems.map((item, index) => (
                <MenuItemComponent
                  key={item.id}
                  item={item}
                  index={index + businessMenuItems.length}
                />
              ))}
            </View>
          </View>

          {/* Account Actions Section */}
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              Account Actions
            </Text>
            <View
              style={[
                styles.menuContainer,
                {backgroundColor: theme.colors.surface},
              ]}>
              {dangerMenuItems.map((item, index) => (
                <MenuItemComponent
                  key={item.id}
                  item={item}
                  index={
                    index + businessMenuItems.length + generalMenuItems.length
                  }
                />
              ))}
            </View>
          </View>

          {/* Attribution Footer */}
          {/* <View style={styles.attributionContainer}>
            <View style={styles.logoContainer}>
              <Image
                resizeMode="contain"
                source={require('../assets/images/parkLogo.png')}
                style={{height: 80, width: '100%'}}
              />
             
            </View>

            <Text
              style={[
                styles.attributionText,
                {color: theme.colors.textSecondary},
              ]}>
              Designed and developed by{' '}
              <Text
                style={[
                  styles.attributionCompany,
                  {color: theme.colors.primary},
                ]}>
                PARK Management Consultants Pvt Ltd
              </Text>
            </Text>
          </View> */}

          <View style={styles.bottomPadding} />
        </ScrollView>
      </Animated.View>
      {renderDeleteModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 10,
    paddingBottom: 25,
    paddingHorizontal: 20,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    opacity: 0.9,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  menuContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  bottomPadding: {
    height: 100,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '80%',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  modalHeader: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#FFF4F4', // Light red background for warning
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 16,
    marginTop: 5,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  modalBody: {
    padding: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  passwordInput: {
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#E0E0E0',
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: '#FF6B6B', // Red color for delete
  },
  modalButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 5,
  },
  // Attribution styles
  attributionContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginTop: 10,
  },
  // Logo styles
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: 'white',
    height: 80,
    width: 100,
    alignSelf: 'center',
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E53E3E', // Red color for the P circle
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  logoLetter: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  logoText: {
    color: '#E53E3E', // Red color for ARK text
    fontSize: 24,
    fontWeight: 'bold',
  },
  attributionText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  attributionCompany: {
    fontWeight: '600',
  },
});

export default AccountScreen;

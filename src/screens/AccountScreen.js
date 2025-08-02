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
      case 'listings':
        navigation.navigate('MyListings');
        break;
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
        Alert.alert('Share', 'Share the app with friends');
        break;
      case 'privacy':
        navigation.navigate('PrivacyPolicy');
        break;
      case 'terms':
        navigation.navigate('TermsConditions');
        break;
      case 'delete':
        Alert.alert(
          'Delete Account',
          'Are you sure you want to delete your account? This action cannot be undone.',
          [
            {text: 'Cancel', style: 'cancel'},
            {text: 'Delete', style: 'destructive'},
          ],
        );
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
    {
      id: '4',
      title: 'My Listings',
      icon: 'store',
      onPress: () => handleMenuPress('listings'),
    },
    {
      id: '5',
      title: 'My Subscriptions',
      icon: 'card-membership',
      onPress: () => handleMenuPress('subscriptions'),
    },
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

          <View style={styles.bottomPadding} />
        </ScrollView>
      </Animated.View>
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
});

export default AccountScreen;

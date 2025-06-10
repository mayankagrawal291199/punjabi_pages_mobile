import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Easing,
  Alert,
  Switch,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PunjabiPagesLogo from '../components/PunjabiPagesLogo';
// Import from centralized AppManager
import {
  COLORS,
  FONTS,
  Navigation,
  CommonStyles,
  Utils,
  wp,
  hp,
  sp,
} from '../utils/AppManager';

// Animation constants
const ANIMATIONS = {
  fast: 200,
  normal: 300,
  slow: 600,
  verySlow: 1000,
};

const SIZES = {
  iconLarge: wp(24),
  iconMedium: wp(20),
};

const menuItems = [
  {
    id: '1',
    title: 'My Businesses',
    subtitle: 'Manage your listed businesses',
    icon: 'business',
    color: COLORS.primary,
  },
  {
    id: '2',
    title: 'Favorites',
    subtitle: 'Your saved businesses',
    icon: 'favorite',
    color: COLORS.error,
  },
  {
    id: '3',
    title: 'Reviews',
    subtitle: 'Your reviews and ratings',
    icon: 'star',
    color: COLORS.yellow,
  },
  {
    id: '4',
    title: 'Help & Support',
    subtitle: 'Get help and contact us',
    icon: 'help',
    color: COLORS.blue,
  },
  {
    id: '5',
    title: 'Settings',
    subtitle: 'App preferences',
    icon: 'settings',
    color: COLORS.gray,
  },
  {
    id: '6',
    title: 'About',
    subtitle: 'About Punjabi Pages',
    icon: 'info',
    color: COLORS.secondary,
  },
];

export const ProfileScreen = ({onBack, onLogout}) => {
  const [user] = useState({
    name: 'Gurpreet Singh',
    email: 'gurpreet.singh@example.com',
    phone: '+61 4XX XXX XXX',
    joinDate: 'January 2024',
    businessCount: 2,
    reviewCount: 15,
  });

  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    const entranceAnimation = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: ANIMATIONS.verySlow,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: ANIMATIONS.slow,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]);

    entranceAnimation.start();
  }, []);

  const handleMenuItemPress = item => {
    switch (item.id) {
      case '1':
        Alert.alert(
          'My Businesses',
          'This feature will show your listed businesses',
        );
        break;
      case '2':
        Alert.alert(
          'Favorites',
          'This feature will show your favorite businesses',
        );
        break;
      case '3':
        Alert.alert(
          'Reviews',
          'This feature will show your reviews and ratings',
        );
        break;
      case '4':
        Alert.alert(
          'Help & Support',
          'Contact us at support@punjabipages.com.au',
        );
        break;
      case '5':
        Alert.alert('Settings', 'This feature will show app settings');
        break;
      case '6':
        Alert.alert(
          'About Punjabi Pages',
          'Version 1.0.0\nConnecting the Punjabi community in Australia',
        );
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Logout', style: 'destructive', onPress: onLogout},
    ]);
  };

  const renderMenuItem = (item, index) => {
    const animatedStyle = {
      opacity: fadeAnim,
      transform: [
        {
          translateX: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [50 * (index % 2 === 0 ? 1 : -1), 0],
          }),
        },
        {scale: scaleAnim},
      ],
    };

    return (
      <Animated.View key={item.id} style={[styles.menuItem, animatedStyle]}>
        <TouchableOpacity
          style={styles.menuItemButton}
          onPress={() => handleMenuItemPress(item)}>
          <View
            style={[styles.menuItemIcon, {backgroundColor: `${item.color}20`}]}>
            <Icon name={item.icon} size={SIZES.iconLarge} color={item.color} />
          </View>
          <View style={styles.menuItemContent}>
            <Text style={styles.menuItemTitle}>{item.title}</Text>
            <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
          </View>
          <Icon
            name="chevron-right"
            size={SIZES.iconMedium}
            color={COLORS.gray}
          />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Header */}
      <LinearGradient
        colors={[COLORS.primary, COLORS.secondary]}
        style={styles.header}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}>
        <Animated.View
          style={[
            styles.headerContent,
            {
              opacity: fadeAnim,
              transform: [{translateY: slideAnim}],
            },
          ]}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Icon
                name="arrow-back"
                size={SIZES.iconLarge}
                color={COLORS.white}
              />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity style={styles.editButton}>
              <Icon name="edit" size={SIZES.iconLarge} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {/* User Info */}
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.name
                  .split(' ')
                  .map(n => n[0])
                  .join('')}
              </Text>
            </View>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <Text style={styles.userPhone}>{user.phone}</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.businessCount}</Text>
              <Text style={styles.statLabel}>Businesses</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{user.reviewCount}</Text>
              <Text style={styles.statLabel}>Reviews</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>
          </View>
        </Animated.View>
      </LinearGradient>

      {/* Menu Items */}
      <ScrollView
        style={styles.menuContainer}
        showsVerticalScrollIndicator={false}>
        {menuItems.map((item, index) => renderMenuItem(item, index))}

        {/* Settings Section */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Preferences</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Icon
                name="notifications"
                size={SIZES.iconLarge}
                color={COLORS.primary}
              />
              <Text style={styles.settingText}>Notifications</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{false: COLORS.gray, true: COLORS.primary}}
              thumbColor={notifications ? COLORS.white : COLORS.lightGray}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Icon
                name="dark-mode"
                size={SIZES.iconLarge}
                color={COLORS.secondary}
              />
              <Text style={styles.settingText}>Dark Mode</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{false: COLORS.gray, true: COLORS.secondary}}
              thumbColor={darkMode ? COLORS.white : COLORS.lightGray}
            />
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={SIZES.iconLarge} color={COLORS.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    paddingTop: hp(50),
    paddingBottom: hp(30),
  },
  headerContent: {
    paddingHorizontal: wp(20),
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(20),
  },
  backButton: {
    padding: wp(8),
  },
  headerTitle: {
    fontSize: sp(20),
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
  },
  editButton: {
    padding: wp(8),
  },
  userInfo: {
    alignItems: 'center',
    marginBottom: hp(20),
  },
  avatar: {
    width: wp(80),
    height: wp(80),
    borderRadius: wp(40),
    backgroundColor: COLORS.whiteShade2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(12),
  },
  avatarText: {
    fontSize: sp(24),
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
  },
  userName: {
    fontSize: sp(24),
    fontWeight: FONTS.weights.bold,
    color: COLORS.white,
    marginBottom: hp(4),
  },
  userEmail: {
    fontSize: sp(16),
    color: COLORS.whiteShade2,
    marginBottom: hp(2),
  },
  userPhone: {
    fontSize: sp(14),
    color: COLORS.whiteShade2,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.whiteShade2,
    borderRadius: wp(15),
    padding: wp(15),
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: sp(20),
    fontWeight: FONTS.weights.bold,
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: sp(12),
    color: COLORS.grayText,
    marginTop: hp(2),
  },
  statDivider: {
    width: 1,
    height: hp(30),
    backgroundColor: COLORS.borderlightColor,
  },
  menuContainer: {
    flex: 1,
    padding: wp(20),
  },
  menuItem: {
    marginBottom: hp(15),
  },
  menuItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: wp(15),
    borderRadius: wp(12),
    ...CommonStyles.shadow,
  },
  menuItemIcon: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(15),
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: sp(16),
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.black,
    marginBottom: hp(2),
  },
  menuItemSubtitle: {
    fontSize: sp(14),
    color: COLORS.grayText,
  },
  settingsSection: {
    marginTop: hp(20),
    marginBottom: hp(30),
  },
  sectionTitle: {
    fontSize: sp(18),
    fontWeight: FONTS.weights.bold,
    color: COLORS.black,
    marginBottom: hp(15),
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: wp(15),
    borderRadius: wp(12),
    marginBottom: hp(10),
    ...CommonStyles.shadow,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: sp(16),
    color: COLORS.black,
    marginLeft: wp(12),
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    padding: wp(15),
    borderRadius: wp(12),
    borderWidth: 1,
    borderColor: COLORS.error,
    marginBottom: hp(30),
  },
  logoutText: {
    fontSize: sp(16),
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.error,
    marginLeft: wp(8),
  },
});

export default ProfileScreen;

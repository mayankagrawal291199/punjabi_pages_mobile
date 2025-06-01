import React, { useState, useRef, useEffect } from 'react';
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
import { COLORS, SIZES, SHADOWS, ANIMATIONS, TYPESIZES } from '../constants/theme';

interface ProfileScreenProps {
  onBack: () => void;
  onLogout: () => void;
}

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
    color: COLORS.warning,
  },
  {
    id: '4',
    title: 'Help & Support',
    subtitle: 'Get help and contact us',
    icon: 'help',
    color: COLORS.info,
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

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onBack, onLogout }) => {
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

  const handleMenuItemPress = (item: any) => {
    switch (item.id) {
      case '1':
        Alert.alert('My Businesses', 'This feature will show your listed businesses');
        break;
      case '2':
        Alert.alert('Favorites', 'This feature will show your favorite businesses');
        break;
      case '3':
        Alert.alert('Reviews', 'This feature will show your reviews and ratings');
        break;
      case '4':
        Alert.alert('Help & Support', 'Contact us at support@punjabipages.com.au');
        break;
      case '5':
        Alert.alert('Settings', 'This feature will show app settings');
        break;
      case '6':
        Alert.alert('About Punjabi Pages', 'Version 1.0.0\nConnecting the Punjabi community in Australia');
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: onLogout },
      ]
    );
  };

  const renderMenuItem = (item: any, index: number) => {
    const animatedStyle = {
      opacity: fadeAnim,
      transform: [
        {
          translateX: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [50 * (index % 2 === 0 ? 1 : -1), 0],
          }),
        },
        { scale: scaleAnim },
      ],
    };

    return (
      <Animated.View key={item.id} style={[styles.menuItem, animatedStyle]}>
        <TouchableOpacity
          style={styles.menuItemButton}
          onPress={() => handleMenuItemPress(item)}
        >
          <View style={[styles.menuItemIcon, { backgroundColor: `${item.color}20` }]}>
            <Icon name={item.icon} size={SIZES.iconLarge} color={item.color} />
          </View>
          <View style={styles.menuItemContent}>
            <Text style={styles.menuItemTitle}>{item.title}</Text>
            <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
          </View>
          <Icon name="chevron-right" size={SIZES.iconMedium} color={COLORS.gray} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      {/* Header */}
      <LinearGradient
        colors={COLORS.gradientPrimary}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Animated.View
          style={[
            styles.headerContent,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Icon name="arrow-back" size={SIZES.iconLarge} color={COLORS.white} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity style={styles.editButton}>
              <Icon name="edit" size={SIZES.iconLarge} color={COLORS.white} />
            </TouchableOpacity>
          </View>
          
          {/* Profile Info */}
          <View style={styles.profileInfo}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={COLORS.gradientSecondary}
                style={styles.avatar}
              >
                <Text style={styles.avatarText}>
                  {user.name.split(' ').map(n => n[0]).join('')}
                </Text>
              </LinearGradient>
            </View>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <Text style={styles.joinDate}>Member since {user.joinDate}</Text>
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
              <Text style={styles.statNumber}>4.8</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>
        </Animated.View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Settings */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Quick Settings</Text>
          <View style={styles.settingsCard}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="notifications" size={SIZES.iconMedium} color={COLORS.primary} />
                <Text style={styles.settingTitle}>Push Notifications</Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: COLORS.lightGray, true: COLORS.primaryLight }}
                thumbColor={notifications ? COLORS.primary : COLORS.gray}
              />
            </View>
            
            <View style={styles.settingDivider} />
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="dark-mode" size={SIZES.iconMedium} color={COLORS.primary} />
                <Text style={styles.settingTitle}>Dark Mode</Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: COLORS.lightGray, true: COLORS.primaryLight }}
                thumbColor={darkMode ? COLORS.primary : COLORS.gray}
              />
            </View>
          </View>
        </Animated.View>

        {/* Menu Items */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.menuContainer}>
            {menuItems.map((item, index) => renderMenuItem(item, index))}
          </View>
        </Animated.View>

        {/* Logout Button */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <LinearGradient
              colors={[COLORS.error, '#FF5722']}
              style={styles.logoutButtonGradient}
            >
              <Icon name="logout" size={SIZES.iconMedium} color={COLORS.white} />
              <Text style={styles.logoutButtonText}>Logout</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* App Info */}
        <Animated.View
          style={[
            styles.section,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.appInfoContainer}>
            <PunjabiPagesLogo size={SIZES.logoSmall} showText={false} />
            <Text style={styles.appName}>Punjabi Pages</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
            <Text style={styles.appDescription}>
              Connecting the Punjabi community in Australia
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: SIZES.extraLarge * 2,
    paddingBottom: SIZES.extraLarge,
    paddingHorizontal: SIZES.large,
  },
  headerContent: {
    gap: SIZES.large,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    padding: SIZES.base,
  },
  headerTitle: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.white,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  editButton: {
    padding: SIZES.base,
  },
  profileInfo: {
    alignItems: 'center',
    gap: SIZES.base,
  },
  avatarContainer: {
    marginBottom: SIZES.base,
  },
  avatar: {
    width: SIZES.logoLarge,
    height: SIZES.logoLarge,
    borderRadius: SIZES.logoLarge / 2,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
  avatarText: {
    fontSize: SIZES.h2,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  userName: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
  },
  userEmail: {
    fontSize: SIZES.body1,
    color: COLORS.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  joinDate: {
    fontSize: SIZES.body2,
    color: COLORS.white,
    opacity: 0.8,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.large,
    alignItems: 'center',
    justifyContent: 'space-around',
    ...SHADOWS.light,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: SIZES.h3,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  statLabel: {
    fontSize: SIZES.body2,
    color: COLORS.white,
    opacity: 0.8,
    marginTop: SIZES.base / 2,
  },
  statDivider: {
    width: 1,
    height: SIZES.extraLarge,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: SIZES.extraLarge,
  },
  sectionTitle: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.text,
    marginHorizontal: SIZES.large,
    marginBottom: SIZES.medium,
    marginTop: SIZES.medium,
  },
  settingsCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: SIZES.large,
    borderRadius: SIZES.radiusLarge,
    padding: SIZES.large,
    ...SHADOWS.medium,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.base,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.medium,
  },
  settingTitle: {
    fontSize: SIZES.body1,
    fontWeight: '600',
    color: COLORS.text,
  },
  settingDivider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SIZES.base,
  },
  menuContainer: {
    gap: SIZES.base,
    paddingHorizontal: SIZES.large,
  },
  menuItem: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radiusLarge,
    overflow: 'hidden',
    ...SHADOWS.light,
  },
  menuItemButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.large,
    gap: SIZES.medium,
  },
  menuItemIcon: {
    width: SIZES.iconXL + SIZES.base,
    height: SIZES.iconXL + SIZES.base,
    borderRadius: SIZES.radiusMedium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: SIZES.body1,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.base / 2,
  },
  menuItemSubtitle: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
  },
  logoutButton: {
    marginHorizontal: SIZES.large,
    borderRadius: SIZES.radiusLarge,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  logoutButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SIZES.medium,
    gap: SIZES.base,
  },
  logoutButtonText: {
    fontSize: SIZES.h5,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  appInfoContainer: {
    alignItems: 'center',
    paddingHorizontal: SIZES.large,
    paddingVertical: SIZES.extraLarge,
    gap: SIZES.base,
  },
  appName: {
    fontSize: SIZES.h4,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: SIZES.base,
  },
  appVersion: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
  },
  appDescription: {
    fontSize: SIZES.body2,
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: SIZES.base,
  },
});

export default ProfileScreen; 
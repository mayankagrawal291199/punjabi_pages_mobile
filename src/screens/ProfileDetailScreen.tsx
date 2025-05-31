import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Dimensions,
  Animated,
  Alert,
  Modal,
  TextInput,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { SIZES } from '../constants/theme';

const { width } = Dimensions.get('window');

interface ProfileDetailScreenProps {
  navigation: any;
}

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  location: string;
  joinDate: string;
  businessCount: number;
  reviewCount: number;
  favoriteCount: number;
  isPremium: boolean;
  isVerified: boolean;
}

const ProfileDetailScreen: React.FC<ProfileDetailScreenProps> = ({ navigation }) => {
  const { theme, toggleTheme, isDarkMode } = useTheme();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  // Mock user data - in real app this would come from API/storage
  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: '1',
    name: 'Rajdeep Singh',
    email: 'user@punjabiPages.com',
    phone: '+44 7700 900123',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    location: 'Southall, London, UK',
    joinDate: '2023-01-15',
    businessCount: 3,
    reviewCount: 47,
    favoriteCount: 23,
    isPremium: true,
    isVerified: true,
  });

  const [editForm, setEditForm] = useState({
    name: userProfile.name,
    email: userProfile.email,
    phone: userProfile.phone,
    location: userProfile.location,
  });

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleEditProfile = () => {
    setUserProfile({
      ...userProfile,
      ...editForm,
    });
    setShowEditModal(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            // In real app, clear user session and navigate to login
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Account Deleted', 'Your account has been deleted.');
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  const menuItems = [
    {
      id: 'businesses',
      title: 'My Businesses',
      subtitle: `${userProfile.businessCount} active listings`,
      icon: 'business',
      color: theme.colors.primary,
      onPress: () => navigation.navigate('BusinessListing'),
    },
    {
      id: 'favorites',
      title: 'Favorites',
      subtitle: `${userProfile.favoriteCount} saved businesses`,
      icon: 'favorite',
      color: theme.colors.error,
      onPress: () => navigation.navigate('Favorites'),
    },
    {
      id: 'reviews',
      title: 'My Reviews',
      subtitle: `${userProfile.reviewCount} reviews written`,
      icon: 'rate-review',
      color: theme.colors.warning,
      onPress: () => navigation.navigate('MyReviews'),
    },
    {
      id: 'subscription',
      title: 'Subscription',
      subtitle: userProfile.isPremium ? 'Premium Member' : 'Free Plan',
      icon: 'card-membership',
      color: theme.colors.accent,
      onPress: () => navigation.navigate('Subscription'),
    },
    {
      id: 'settings',
      title: 'Settings',
      subtitle: 'App preferences & privacy',
      icon: 'settings',
      color: theme.colors.textSecondary,
      onPress: () => setShowSettingsModal(true),
    },
    {
      id: 'help',
      title: 'Help & Support',
      subtitle: 'FAQs, contact support',
      icon: 'help',
      color: theme.colors.info,
      onPress: () => navigation.navigate('Help'),
    },
  ];

  const renderProfileHeader = () => (
    <Animated.View
      style={[
        styles.profileHeader,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
        },
      ]}>
      <LinearGradient
        colors={theme.colors.gradientPrimary}
        style={styles.headerGradient}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setShowEditModal(true)}>
          <Icon name="edit" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.profileInfo}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: userProfile.avatar }} style={styles.avatar} />
            {userProfile.isVerified && (
              <View style={styles.verifiedBadge}>
                <Icon name="verified" size={16} color="#FFFFFF" />
              </View>
            )}
            {userProfile.isPremium && (
              <View style={styles.premiumBadge}>
                <Icon name="diamond" size={14} color="#FFFFFF" />
              </View>
            )}
          </View>
          
          <Text style={styles.userName}>{userProfile.name}</Text>
          <Text style={styles.userEmail}>{userProfile.email}</Text>
          
          <View style={styles.locationContainer}>
            <Icon name="location-on" size={16} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.userLocation}>{userProfile.location}</Text>
          </View>
          
          <Text style={styles.joinDate}>
            Member since {new Date(userProfile.joinDate).toLocaleDateString('en-GB', {
              month: 'long',
              year: 'numeric'
            })}
          </Text>
        </View>
      </LinearGradient>
    </Animated.View>
  );

  const renderStatsCard = () => (
    <Animated.View
      style={[
        styles.statsCard,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      <View style={styles.statItem}>
        <Text style={[styles.statNumber, { color: theme.colors.primary }]}>
          {userProfile.businessCount}
        </Text>
        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
          Businesses
        </Text>
      </View>
      
      <View style={[styles.statDivider, { backgroundColor: theme.colors.border }]} />
      
      <View style={styles.statItem}>
        <Text style={[styles.statNumber, { color: theme.colors.warning }]}>
          {userProfile.reviewCount}
        </Text>
        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
          Reviews
        </Text>
      </View>
      
      <View style={[styles.statDivider, { backgroundColor: theme.colors.border }]} />
      
      <View style={styles.statItem}>
        <Text style={[styles.statNumber, { color: theme.colors.error }]}>
          {userProfile.favoriteCount}
        </Text>
        <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
          Favorites
        </Text>
      </View>
    </Animated.View>
  );

  const renderMenuItem = (item: any, index: number) => {
    const itemFadeAnim = useRef(new Animated.Value(0)).current;
    const itemSlideAnim = useRef(new Animated.Value(30)).current;

    useEffect(() => {
      const delay = index * 100;
      Animated.parallel([
        Animated.timing(itemFadeAnim, {
          toValue: 1,
          duration: 600,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(itemSlideAnim, {
          toValue: 0,
          duration: 500,
          delay,
          useNativeDriver: true,
        }),
      ]).start();
    }, []);

    return (
      <Animated.View
        key={item.id}
        style={[
          styles.menuItem,
          {
            backgroundColor: theme.colors.surface,
            opacity: itemFadeAnim,
            transform: [{ translateX: itemSlideAnim }],
          },
        ]}>
        <TouchableOpacity style={styles.menuItemContent} onPress={item.onPress}>
          <View style={[styles.menuIcon, { backgroundColor: `${item.color}20` }]}>
            <Icon name={item.icon} size={24} color={item.color} />
          </View>
          
          <View style={styles.menuText}>
            <Text style={[styles.menuTitle, { color: theme.colors.text }]}>
              {item.title}
            </Text>
            <Text style={[styles.menuSubtitle, { color: theme.colors.textSecondary }]}>
              {item.subtitle}
            </Text>
          </View>
          
          <Icon name="chevron-right" size={24} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderEditModal = () => (
    <Modal
      visible={showEditModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowEditModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              Edit Profile
            </Text>
            <TouchableOpacity onPress={() => setShowEditModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.editForm}>
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Name</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                value={editForm.name}
                onChangeText={(text) => setEditForm({ ...editForm, name: text })}
                placeholder="Enter your name"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Email</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                value={editForm.email}
                onChangeText={(text) => setEditForm({ ...editForm, email: text })}
                placeholder="Enter your email"
                placeholderTextColor={theme.colors.textSecondary}
                keyboardType="email-address"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Phone</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                value={editForm.phone}
                onChangeText={(text) => setEditForm({ ...editForm, phone: text })}
                placeholder="Enter your phone"
                placeholderTextColor={theme.colors.textSecondary}
                keyboardType="phone-pad"
              />
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: theme.colors.text }]}>Location</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.colors.background, color: theme.colors.text }]}
                value={editForm.location}
                onChangeText={(text) => setEditForm({ ...editForm, location: text })}
                placeholder="Enter your location"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>
          </ScrollView>
          
          <View style={styles.modalActions}>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: theme.colors.border }]}
              onPress={() => setShowEditModal(false)}>
              <Text style={[styles.modalButtonText, { color: theme.colors.text }]}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: theme.colors.primary }]}
              onPress={handleEditProfile}>
              <Text style={[styles.modalButtonText, { color: theme.colors.textInverse }]}>
                Save Changes
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  const renderSettingsModal = () => (
    <Modal
      visible={showSettingsModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowSettingsModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.colors.surface }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>
              Settings
            </Text>
            <TouchableOpacity onPress={() => setShowSettingsModal(false)}>
              <Icon name="close" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.settingsContent}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="dark-mode" size={24} color={theme.colors.text} />
                <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                  Dark Mode
                </Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={toggleTheme}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={isDarkMode ? theme.colors.textInverse : theme.colors.text}
              />
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="notifications" size={24} color={theme.colors.text} />
                <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                  Push Notifications
                </Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={notificationsEnabled ? theme.colors.textInverse : theme.colors.text}
              />
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="location-on" size={24} color={theme.colors.text} />
                <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                  Location Services
                </Text>
              </View>
              <Switch
                value={locationEnabled}
                onValueChange={setLocationEnabled}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={locationEnabled ? theme.colors.textInverse : theme.colors.text}
              />
            </View>
            
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="email" size={24} color={theme.colors.text} />
                <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
                  Marketing Emails
                </Text>
              </View>
              <Switch
                value={marketingEnabled}
                onValueChange={setMarketingEnabled}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={marketingEnabled ? theme.colors.textInverse : theme.colors.text}
              />
            </View>
          </ScrollView>
          
          <View style={styles.dangerZone}>
            <TouchableOpacity
              style={[styles.dangerButton, { borderColor: theme.colors.error }]}
              onPress={handleLogout}>
              <Icon name="logout" size={20} color={theme.colors.error} />
              <Text style={[styles.dangerButtonText, { color: theme.colors.error }]}>
                Logout
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.dangerButton, { borderColor: theme.colors.error }]}
              onPress={handleDeleteAccount}>
              <Icon name="delete-forever" size={20} color={theme.colors.error} />
              <Text style={[styles.dangerButtonText, { color: theme.colors.error }]}>
                Delete Account
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.primary}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderProfileHeader()}
        {renderStatsCard()}
        
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => renderMenuItem(item, index))}
        </View>
      </ScrollView>

      {renderEditModal()}
      {renderSettingsModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    height: 280,
    marginBottom: -40,
  },
  headerGradient: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  editButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  profileInfo: {
    alignItems: 'center',
    paddingTop: 60,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  premiumBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF9800',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 10,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  userLocation: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 5,
  },
  joinDate: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  statsCard: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: '100%',
    marginHorizontal: 20,
  },
  menuContainer: {
    paddingHorizontal: 20,
  },
  menuItem: {
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: width - 40,
    maxHeight: '80%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  editForm: {
    padding: 20,
    maxHeight: 300,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingsContent: {
    padding: 20,
    maxHeight: 400,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    marginLeft: 16,
  },
  dangerZone: {
    padding: 20,
    gap: 12,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProfileDetailScreen; 
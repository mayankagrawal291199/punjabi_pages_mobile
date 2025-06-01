import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Business } from '../constants/businessData';

// Define the Category interface
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description?: string;
}

// Define the root stack parameter list
export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  MainApp: undefined;
  BusinessDetail: { business: Business };
  CategoryDetail: { category: Category };
  MyListings: undefined;
  Favourites: undefined;
  BusinessListing: undefined;
  EditListing: { listing: Business };
  ListingAnalytics: { listing: Business };
  MyReviews: undefined;
  ListMyBusiness: undefined;
  PersonalDetails: undefined;
  MyLocation: undefined;
  MySubscriptions: undefined;
  MyLeads: undefined;
  Support: undefined;
  PrivacyPolicy: undefined;
  TermsConditions: undefined;
  PromoteListing: { listing: Business };
  AddListing: undefined;
  Subscription: undefined;
  Help: undefined;
};

// Define navigation prop types for each screen
export type BusinessDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'BusinessDetail'>;
export type BusinessDetailScreenRouteProp = RouteProp<RootStackParamList, 'BusinessDetail'>;

export type CategoryDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CategoryDetail'>;
export type CategoryDetailScreenRouteProp = RouteProp<RootStackParamList, 'CategoryDetail'>;

export type EditListingScreenNavigationProp = StackNavigationProp<RootStackParamList, 'EditListing'>;
export type EditListingScreenRouteProp = RouteProp<RootStackParamList, 'EditListing'>;

export type ListingAnalyticsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'ListingAnalytics'>;
export type ListingAnalyticsScreenRouteProp = RouteProp<RootStackParamList, 'ListingAnalytics'>;

// Define screen props interfaces
export interface BusinessDetailProps {
  navigation: BusinessDetailScreenNavigationProp;
  route: BusinessDetailScreenRouteProp;
}

export interface CategoryDetailScreenProps {
  navigation: CategoryDetailScreenNavigationProp;
  route: CategoryDetailScreenRouteProp;
}

export interface EditListingScreenProps {
  navigation: EditListingScreenNavigationProp;
  route: EditListingScreenRouteProp;
}

export interface ListingAnalyticsScreenProps {
  navigation: ListingAnalyticsScreenNavigationProp;
  route: ListingAnalyticsScreenRouteProp;
}

// Re-export Business type for convenience
export { Business }; 
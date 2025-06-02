// Note: In JavaScript, we don't have TypeScript interfaces or type definitions
// These would typically be handled with PropTypes or JSDoc comments for documentation

// For documentation purposes, here are the expected shapes:

// Category shape:
// {
//   id: string,
//   name: string,
//   icon: string,
//   color: string,
//   description?: string
// }

// RootStackParamList navigation routes:
// Splash: undefined
// Login: undefined
// SignUp: undefined
// ForgotPassword: undefined
// MainApp: undefined
// BusinessDetail: { business: Business }
// CategoryDetail: { category: Category }
// MyListings: undefined
// Favourites: undefined
// BusinessListing: undefined
// EditListing: { listing: Business }
// ListingAnalytics: { listing: Business }
// MyReviews: undefined
// ListMyBusiness: undefined
// PersonalDetails: undefined
// MyLocation: undefined
// MySubscriptions: undefined
// MyLeads: undefined
// Support: undefined
// PrivacyPolicy: undefined
// TermsConditions: undefined
// PromoteListing: { listing: Business }
// AddListing: undefined
// Subscription: undefined
// Help: undefined

// Re-export Business type for convenience - this would come from businessData
export {Business} from '../constants/businessData';

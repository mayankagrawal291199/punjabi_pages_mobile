export interface Business {
  id: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  image: string;
  images?: string[];
  rating: number;
  reviewCount: number;
  phone: string;
  email: string;
  website: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  hours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  price: string;
  features: string[];
  gallery: string[];
  services: string[];
  isVerified: boolean;
  isPremium: boolean;
  isFeatured: boolean;
  featured?: boolean;
  verified?: boolean;
  status: 'active' | 'pending' | 'suspended';
  dateAdded: string;
  createdAt?: string;
  owner: {
    name: string;
    phone: string;
    email: string;
  };
  socialMedia: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    linkedin?: string;
  };
  reviewsList: Review[];
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export const businessListings: Business[] = [
  // {
  //   id: '1',
  //   name: 'Golden Temple Restaurant',
  //   description: 'Authentic Punjabi cuisine with traditional flavors and warm hospitality. Experience the taste of Punjab with our signature dishes including butter chicken, dal makhani, and fresh naan bread.',
  //   category: 'Food',
  //   subcategory: 'Punjabi Restaurant',
  //   image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
  //   rating: 4.8,
  //   reviewCount: 156,
  //   phone: '+44 20 8574 1234',
  //   email: 'info@goldentemple.co.uk',
  //   website: 'https://goldentemple.co.uk',
  //   address: '123 The Broadway',
  //   city: 'Southall',
  //   country: 'United Kingdom',
  //   postalCode: 'UB1 1LN',
  //   hours: {
  //     monday: '11:00 AM - 11:00 PM',
  //     tuesday: '11:00 AM - 11:00 PM',
  //     wednesday: '11:00 AM - 11:00 PM',
  //     thursday: '11:00 AM - 11:00 PM',
  //     friday: '11:00 AM - 11:30 PM',
  //     saturday: '11:00 AM - 11:30 PM',
  //     sunday: '12:00 PM - 10:30 PM',
  //   },
  //   price: '££',
  //   features: ['Halal', 'Vegetarian Options', 'Takeaway', 'Delivery', 'Dine-in', 'Family Friendly'],
  //   gallery: [
  //     'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
  //   ],
  //   services: ['Dine-in', 'Takeaway', 'Delivery', 'Catering', 'Private Events'],
  //   isVerified: true,
  //   isPremium: true,
  //   isFeatured: true,
  //   status: 'active',
  //   dateAdded: '2024-01-15',
  //   owner: {
  //     name: 'Harpreet Singh',
  //     phone: '+44 20 8574 1234',
  //     email: 'harpreet@goldentemple.co.uk',
  //   },
  //   socialMedia: {
  //     facebook: 'https://facebook.com/goldentemplerestaurant',
  //     instagram: 'https://instagram.com/goldentemple_uk',
  //   },
  //   reviewsList: [
  //     {
  //       id: '1',
  //       user: 'Sarah Johnson',
  //       rating: 5,
  //       comment: 'Amazing authentic Punjabi food! The butter chicken was incredible and the service was excellent.',
  //       date: '2024-03-15',
  //       helpful: 12,
  //     },
  //     {
  //       id: '2',
  //       user: 'Rajesh Patel',
  //       rating: 5,
  //       comment: 'Best Punjabi restaurant in Southall. Feels like home!',
  //       date: '2024-03-10',
  //       helpful: 8,
  //     },
  //   ],
  // },
  // {
  //   id: '2',
  //   name: 'Punjab Beauty Salon',
  //   description: 'Professional beauty services including hair styling, makeup, traditional henna designs, and bridal packages. Specializing in Indian and Pakistani beauty treatments.',
  //   category: 'Beauty',
  //   subcategory: 'Hair & Beauty Salon',
  //   image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
  //   rating: 4.6,
  //   reviewCount: 89,
  //   phone: '+44 121 456 7890',
  //   email: 'info@punjabbeauty.co.uk',
  //   website: 'https://punjabbeauty.co.uk',
  //   address: '456 Soho Road',
  //   city: 'Birmingham',
  //   country: 'United Kingdom',
  //   postalCode: 'B21 9LR',
  //   hours: {
  //     monday: 'Closed',
  //     tuesday: '9:00 AM - 7:00 PM',
  //     wednesday: '9:00 AM - 7:00 PM',
  //     thursday: '9:00 AM - 7:00 PM',
  //     friday: '9:00 AM - 7:00 PM',
  //     saturday: '9:00 AM - 7:00 PM',
  //     sunday: '10:00 AM - 5:00 PM',
  //   },
  //   price: '£££',
  //   features: ['Bridal Services', 'Henna', 'Hair Styling', 'Makeup', 'Threading', 'Waxing'],
  //   gallery: [
  //     'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop',
  //   ],
  //   services: ['Hair Cut & Style', 'Bridal Makeup', 'Henna Design', 'Threading', 'Facial', 'Manicure & Pedicure'],
  //   isVerified: true,
  //   isPremium: false,
  //   isFeatured: true,
  //   status: 'active',
  //   dateAdded: '2024-02-20',
  //   owner: {
  //     name: 'Simran Kaur',
  //     phone: '+44 121 456 7890',
  //     email: 'simran@punjabbeauty.co.uk',
  //   },
  //   socialMedia: {
  //     facebook: 'https://facebook.com/punjabbeautysalon',
  //     instagram: 'https://instagram.com/punjab_beauty_uk',
  //   },
  //   reviewsList: [
  //     {
  //       id: '3',
  //       user: 'Priya Sharma',
  //       rating: 5,
  //       comment: 'Excellent bridal makeup service! Simran is very talented and professional.',
  //       date: '2024-03-12',
  //       helpful: 15,
  //     },
  //   ],
  // },
  // {
  //   id: '3',
  //   name: 'Sikh Community Center',
  //   description: 'Community center offering religious services, cultural events, Punjabi language classes, and community support. Home to a beautiful Gurdwara with daily prayers and langar.',
  //   category: 'Community',
  //   subcategory: 'Religious Center',
  //   image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
  //   rating: 4.9,
  //   reviewCount: 234,
  //   phone: '+1 416 123 4567',
  //   email: 'info@sikhcenter.ca',
  //   website: 'https://sikhcenter.ca',
  //   address: '789 Pine Street',
  //   city: 'Toronto',
  //   country: 'Canada',
  //   postalCode: 'M4X 1M1',
  //   hours: {
  //     monday: '5:00 AM - 10:00 PM',
  //     tuesday: '5:00 AM - 10:00 PM',
  //     wednesday: '5:00 AM - 10:00 PM',
  //     thursday: '5:00 AM - 10:00 PM',
  //     friday: '5:00 AM - 10:00 PM',
  //     saturday: '5:00 AM - 10:00 PM',
  //     sunday: '5:00 AM - 10:00 PM',
  //   },
  //   price: 'Free',
  //   features: ['Gurdwara', 'Langar', 'Events', 'Classes', 'Community Support', 'Parking'],
  //   gallery: [
  //     'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
  //   ],
  //   services: ['Daily Prayers', 'Langar Service', 'Wedding Ceremonies', 'Cultural Events', 'Language Classes'],
  //   isVerified: false,
  //   isPremium: false,
  //   isFeatured: false,
  //   status: 'pending',
  //   dateAdded: '2024-03-10',
  //   owner: {
  //     name: 'Gurbir Singh',
  //     phone: '+1 416 123 4567',
  //     email: 'gurbir@sikhcenter.ca',
  //   },
  //   socialMedia: {
  //     facebook: 'https://facebook.com/sikhcentertoronto',
  //     youtube: 'https://youtube.com/sikhcentertoronto',
  //   },
  //   reviewsList: [
  //     {
  //       id: '4',
  //       user: 'Manpreet Kaur',
  //       rating: 5,
  //       comment: 'Beautiful Gurdwara with excellent community services. The langar is always delicious!',
  //       date: '2024-03-08',
  //       helpful: 25,
  //     },
  //   ],
  // },
  // {
  //   id: '4',
  //   name: 'Singh Brothers Textiles',
  //   description: 'Premium Indian clothing store specializing in traditional Punjabi suits, sarees, lehengas, and men\'s formal wear. Custom tailoring services available.',
  //   category: 'Clothing',
  //   subcategory: 'Traditional Clothing',
  //   image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=300&fit=crop',
  //   rating: 4.7,
  //   reviewCount: 67,
  //   phone: '+44 161 234 5678',
  //   email: 'info@singhbrothersmcr.co.uk',
  //   website: 'https://singhbrothersmcr.co.uk',
  //   address: '321 Wilmslow Road',
  //   city: 'Manchester',
  //   country: 'United Kingdom',
  //   postalCode: 'M14 6XS',
  //   hours: {
  //     monday: '10:00 AM - 8:00 PM',
  //     tuesday: '10:00 AM - 8:00 PM',
  //     wednesday: '10:00 AM - 8:00 PM',
  //     thursday: '10:00 AM - 8:00 PM',
  //     friday: '10:00 AM - 8:00 PM',
  //     saturday: '10:00 AM - 8:00 PM',
  //     sunday: '11:00 AM - 6:00 PM',
  //   },
  //   price: '£££',
  //   features: ['Custom Tailoring', 'Bridal Wear', 'Men\'s Suits', 'Sarees', 'Alterations', 'Online Orders'],
  //   gallery: [
  //     'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=300&fit=crop',
  //   ],
  //   services: ['Custom Tailoring', 'Alterations', 'Bridal Consultation', 'Online Shopping', 'Home Delivery'],
  //   isVerified: true,
  //   isPremium: true,
  //   isFeatured: true,
  //   status: 'active',
  //   dateAdded: '2024-01-25',
  //   owner: {
  //     name: 'Jasbir Singh',
  //     phone: '+44 161 234 5678',
  //     email: 'jasbir@singhbrothersmcr.co.uk',
  //   },
  //   socialMedia: {
  //     facebook: 'https://facebook.com/singhbrotherstextiles',
  //     instagram: 'https://instagram.com/singhbros_mcr',
  //   },
  //   reviewsList: [
  //     {
  //       id: '5',
  //       user: 'Amandeep Kaur',
  //       rating: 5,
  //       comment: 'Beautiful collection and excellent tailoring. Perfect for my wedding!',
  //       date: '2024-03-05',
  //       helpful: 18,
  //     },
  //   ],
  // },
  // {
  //   id: '5',
  //   name: 'Punjabi Dhaba Express',
  //   description: 'Fast-casual Punjabi restaurant serving authentic street food, parathas, and traditional curries. Quick service with home-style cooking.',
  //   category: 'Food',
  //   subcategory: 'Fast Food',
  //   image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
  //   rating: 4.4,
  //   reviewCount: 92,
  //   phone: '+1 604 987 6543',
  //   email: 'info@punjabidhaba.ca',
  //   website: 'https://punjabidhaba.ca',
  //   address: '567 Fraser Street',
  //   city: 'Vancouver',
  //   country: 'Canada',
  //   postalCode: 'V5W 2Z4',
  //   hours: {
  //     monday: '11:00 AM - 10:00 PM',
  //     tuesday: '11:00 AM - 10:00 PM',
  //     wednesday: '11:00 AM - 10:00 PM',
  //     thursday: '11:00 AM - 10:00 PM',
  //     friday: '11:00 AM - 11:00 PM',
  //     saturday: '11:00 AM - 11:00 PM',
  //     sunday: '12:00 PM - 10:00 PM',
  //   },
  //   price: '£',
  //   features: ['Quick Service', 'Takeaway', 'Delivery', 'Vegetarian', 'Vegan Options', 'Student Discount'],
  //   gallery: [
  //     'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
  //   ],
  //   services: ['Quick Service', 'Takeaway', 'Delivery', 'Catering'],
  //   isVerified: false,
  //   isPremium: false,
  //   isFeatured: false,
  //   status: 'active',
  //   dateAdded: '2024-02-28',
  //   owner: {
  //     name: 'Kuldeep Singh',
  //     phone: '+1 604 987 6543',
  //     email: 'kuldeep@punjabidhaba.ca',
  //   },
  //   socialMedia: {
  //     instagram: 'https://instagram.com/punjabi_dhaba_express',
  //   },
  //   reviewsList: [
  //     {
  //       id: '6',
  //       user: 'Ravi Kumar',
  //       rating: 4,
  //       comment: 'Good food at reasonable prices. The chole bhature is excellent!',
  //       date: '2024-03-01',
  //       helpful: 7,
  //     },
  //   ],
  // },
  // {
  //   id: '6',
  //   name: 'Khalsa Fitness Gym',
  //   description: 'Modern fitness center with state-of-the-art equipment, personal training, and group fitness classes. Welcoming environment for the Punjabi community.',
  //   category: 'Fitness',
  //   subcategory: 'Gym',
  //   image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
  //   rating: 4.5,
  //   reviewCount: 78,
  //   phone: '+44 20 8965 4321',
  //   email: 'info@khalsafitness.co.uk',
  //   website: 'https://khalsafitness.co.uk',
  //   address: '890 High Street',
  //   city: 'Hounslow',
  //   country: 'United Kingdom',
  //   postalCode: 'TW3 1NA',
  //   hours: {
  //     monday: '5:00 AM - 11:00 PM',
  //     tuesday: '5:00 AM - 11:00 PM',
  //     wednesday: '5:00 AM - 11:00 PM',
  //     thursday: '5:00 AM - 11:00 PM',
  //     friday: '5:00 AM - 11:00 PM',
  //     saturday: '6:00 AM - 10:00 PM',
  //     sunday: '7:00 AM - 9:00 PM',
  //   },
  //   price: '££',
  //   features: ['Personal Training', 'Group Classes', 'Cardio Equipment', 'Weight Training', 'Changing Rooms', 'Parking'],
  //   gallery: [
  //     'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400&h=300&fit=crop',
  //   ],
  //   services: ['Gym Membership', 'Personal Training', 'Group Classes', 'Nutrition Consultation'],
  //   isVerified: true,
  //   isPremium: false,
  //   isFeatured: false,
  //   status: 'active',
  //   dateAdded: '2024-02-15',
  //   owner: {
  //     name: 'Balwinder Singh',
  //     phone: '+44 20 8965 4321',
  //     email: 'balwinder@khalsafitness.co.uk',
  //   },
  //   socialMedia: {
  //     facebook: 'https://facebook.com/khalsafitnessgym',
  //     instagram: 'https://instagram.com/khalsa_fitness_uk',
  //   },
  //   reviewsList: [
  //     {
  //       id: '7',
  //       user: 'Gurpreet Singh',
  //       rating: 5,
  //       comment: 'Great gym with friendly staff. Clean facilities and good equipment.',
  //       date: '2024-02-28',
  //       helpful: 12,
  //     },
  //   ],
  // },
  // {
  //   id: '7',
  //   name: 'Punjab Law Associates',
  //   description: 'Experienced legal firm specializing in immigration law, family law, and business law. Serving the Punjabi community with bilingual services.',
  //   category: 'Legal',
  //   subcategory: 'Law Firm',
  //   image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop',
  //   rating: 4.8,
  //   reviewCount: 45,
  //   phone: '+1 647 555 0123',
  //   email: 'info@punjablawassociates.ca',
  //   website: 'https://punjablawassociates.ca',
  //   address: '1234 Gerrard Street East',
  //   city: 'Toronto',
  //   country: 'Canada',
  //   postalCode: 'M4L 1Y7',
  //   hours: {
  //     monday: '9:00 AM - 6:00 PM',
  //     tuesday: '9:00 AM - 6:00 PM',
  //     wednesday: '9:00 AM - 6:00 PM',
  //     thursday: '9:00 AM - 6:00 PM',
  //     friday: '9:00 AM - 6:00 PM',
  //     saturday: '10:00 AM - 4:00 PM',
  //     sunday: 'Closed',
  //   },
  //   price: '££££',
  //   features: ['Immigration Law', 'Family Law', 'Business Law', 'Bilingual Service', 'Free Consultation', 'Emergency Service'],
  //   gallery: [
  //     'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=300&fit=crop',
  //   ],
  //   services: ['Immigration Consultation', 'Family Law', 'Business Registration', 'Document Translation'],
  //   isVerified: true,
  //   isPremium: true,
  //   isFeatured: true,
  //   status: 'active',
  //   dateAdded: '2024-01-10',
  //   owner: {
  //     name: 'Advocate Rajinder Kaur',
  //     phone: '+1 647 555 0123',
  //     email: 'rajinder@punjablawassociates.ca',
  //   },
  //   socialMedia: {
  //     facebook: 'https://facebook.com/punjablawassociates',
  //     linkedin: 'https://linkedin.com/company/punjab-law-associates',
  //   },
  //   reviewsList: [
  //     {
  //       id: '8',
  //       user: 'Hardeep Singh',
  //       rating: 5,
  //       comment: 'Excellent service for immigration matters. Very professional and knowledgeable.',
  //       date: '2024-03-14',
  //       helpful: 22,
  //     },
  //   ],
  // },
  // {
  //   id: '8',
  //   name: 'Guru Nanak Medical Centre',
  //   description: 'Comprehensive healthcare facility providing family medicine, specialist consultations, and preventive care with culturally sensitive approach.',
  //   category: 'Health',
  //   subcategory: 'Medical Center',
  //   image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop',
  //   rating: 4.6,
  //   reviewCount: 134,
  //   phone: '+44 20 8813 9876',
  //   email: 'info@gurunanakmedical.co.uk',
  //   website: 'https://gurunanakmedical.co.uk',
  //   address: '456 Green Lane',
  //   city: 'Southall',
  //   country: 'United Kingdom',
  //   postalCode: 'UB2 4BD',
  //   hours: {
  //     monday: '8:00 AM - 6:00 PM',
  //     tuesday: '8:00 AM - 6:00 PM',
  //     wednesday: '8:00 AM - 6:00 PM',
  //     thursday: '8:00 AM - 6:00 PM',
  //     friday: '8:00 AM - 6:00 PM',
  //     saturday: '9:00 AM - 1:00 PM',
  //     sunday: 'Emergency Only',
  //   },
  //   price: 'NHS/Private',
  //   features: ['NHS Services', 'Private Consultations', 'Bilingual Staff', 'Online Booking', 'Pharmacy', 'Lab Services'],
  //   gallery: [
  //     'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
  //     'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=300&fit=crop',
  //   ],
  //   services: ['General Practice', 'Specialist Consultations', 'Health Screenings', 'Vaccinations', 'Pharmacy'],
  //   isVerified: true,
  //   isPremium: false,
  //   isFeatured: true,
  //   status: 'active',
  //   dateAdded: '2024-01-20',
  //   owner: {
  //     name: 'Dr. Amarjit Singh',
  //     phone: '+44 20 8813 9876',
  //     email: 'dr.amarjit@gurunanakmedical.co.uk',
  //   },
  //   socialMedia: {
  //     facebook: 'https://facebook.com/gurunanakmedicalcentre',
  //   },
  //   reviewsList: [
  //     {
  //       id: '9',
  //       user: 'Jasbir Kaur',
  //       rating: 5,
  //       comment: 'Excellent medical care with understanding of our cultural needs. Highly recommended!',
  //       date: '2024-03-11',
  //       helpful: 19,
  //     },
  //   ],
  // },
];

export const featuredBusinesses = businessListings.filter(business => business.isFeatured);
export const verifiedBusinesses = businessListings.filter(business => business.isVerified);
export const premiumBusinesses = businessListings.filter(business => business.isPremium);

export const getBusinessById = (id: string): Business | undefined => {
  return businessListings.find(business => business.id === id);
};

export const getBusinessesByCategory = (category: string): Business[] => {
  return businessListings.filter(business => 
    (business.category?.toLowerCase() || '') === (category?.toLowerCase() || '')
  );
};

export const getBusinessesByCity = (city: string): Business[] => {
  return businessListings.filter(business => 
    (business.city?.toLowerCase() || '') === (city?.toLowerCase() || '')
  );
};

export const searchBusinesses = (query: string): Business[] => {
  const lowercaseQuery = query.toLowerCase();
  return businessListings.filter(business =>
    (business.name?.toLowerCase() || '').includes(lowercaseQuery) ||
    (business.description?.toLowerCase() || '').includes(lowercaseQuery) ||
    (business.category?.toLowerCase() || '').includes(lowercaseQuery) ||
    (business.subcategory?.toLowerCase() || '').includes(lowercaseQuery) ||
    (business.city?.toLowerCase() || '').includes(lowercaseQuery) ||
    (business.features || []).some(feature => (feature?.toLowerCase() || '').includes(lowercaseQuery)) ||
    (business.services || []).some(service => (service?.toLowerCase() || '').includes(lowercaseQuery))
  );
}; 
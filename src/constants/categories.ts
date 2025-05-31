import { COLORS } from './theme';

export interface SubCategory {
  id: string;
  name: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  subcategories: SubCategory[];
  featured?: boolean;
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Restaurant & Food',
    icon: 'restaurant',
    color: COLORS.secondary,
    description: 'Authentic Punjabi restaurants, cafes, and food services',
    featured: true,
    subcategories: [
      { id: '1-1', name: 'Punjabi Restaurants' },
      { id: '1-2', name: 'Indian Cuisine' },
      { id: '1-3', name: 'Vegetarian Restaurants' },
      { id: '1-4', name: 'Fast Food' },
      { id: '1-5', name: 'Catering Services' },
      { id: '1-6', name: 'Food Trucks' },
      { id: '1-7', name: 'Bakeries' },
      { id: '1-8', name: 'Sweet Shops' },
    ],
  },
  {
    id: '2',
    name: 'Religious Centers',
    icon: 'account-balance',
    color: COLORS.primary,
    description: 'Gurdwaras, temples, and religious institutions',
    featured: true,
    subcategories: [
      { id: '2-1', name: 'Gurdwaras' },
      { id: '2-2', name: 'Hindu Temples' },
      { id: '2-3', name: 'Community Centers' },
      { id: '2-4', name: 'Religious Schools' },
      { id: '2-5', name: 'Prayer Halls' },
      { id: '2-6', name: 'Religious Books' },
    ],
  },
  {
    id: '3',
    name: 'Grocery & Shopping',
    icon: 'shopping-cart',
    color: COLORS.secondary,
    description: 'Indian grocery stores, spices, and specialty items',
    subcategories: [
      { id: '3-1', name: 'Indian Grocery' },
      { id: '3-2', name: 'Spices & Herbs' },
      { id: '3-3', name: 'Fresh Produce' },
      { id: '3-4', name: 'Frozen Foods' },
      { id: '3-5', name: 'Snacks & Sweets' },
      { id: '3-6', name: 'Religious Items' },
      { id: '3-7', name: 'Kitchen Utensils' },
      { id: '3-8', name: 'Traditional Clothing' },
    ],
  },
  {
    id: '4',
    name: 'Education & Training',
    icon: 'school',
    color: COLORS.primary,
    description: 'Schools, coaching, language classes, and educational services',
    subcategories: [
      { id: '4-1', name: 'Punjabi Language Classes' },
      { id: '4-2', name: 'Music & Dance Classes' },
      { id: '4-3', name: 'Academic Coaching' },
      { id: '4-4', name: 'IT Training' },
      { id: '4-5', name: 'Vocational Training' },
      { id: '4-6', name: 'Driving Schools' },
      { id: '4-7', name: 'Religious Education' },
    ],
  },
  {
    id: '5',
    name: 'Healthcare & Medical',
    icon: 'local-hospital',
    color: COLORS.secondary,
    description: 'Doctors, clinics, pharmacy, and medical services',
    subcategories: [
      { id: '5-1', name: 'General Practitioners' },
      { id: '5-2', name: 'Specialists' },
      { id: '5-3', name: 'Dental Clinics' },
      { id: '5-4', name: 'Physiotherapy' },
      { id: '5-5', name: 'Pharmacy' },
      { id: '5-6', name: 'Optometry' },
      { id: '5-7', name: 'Mental Health' },
      { id: '5-8', name: 'Alternative Medicine' },
    ],
  },
  {
    id: '6',
    name: 'Professional Services',
    icon: 'business-center',
    color: COLORS.primary,
    description: 'Legal, financial, real estate, and business services',
    subcategories: [
      { id: '6-1', name: 'Immigration Lawyers' },
      { id: '6-2', name: 'Accountants' },
      { id: '6-3', name: 'Real Estate Agents' },
      { id: '6-4', name: 'Insurance Agents' },
      { id: '6-5', name: 'Tax Services' },
      { id: '6-6', name: 'Business Consultants' },
      { id: '6-7', name: 'Translation Services' },
      { id: '6-8', name: 'Notary Services' },
    ],
  },
  {
    id: '7',
    name: 'Beauty & Wellness',
    icon: 'spa',
    color: COLORS.secondary,
    description: 'Salons, spa, beauty treatments, and wellness services',
    subcategories: [
      { id: '7-1', name: 'Hair Salons' },
      { id: '7-2', name: 'Beauty Parlors' },
      { id: '7-3', name: 'Spa & Massage' },
      { id: '7-4', name: 'Nail Salons' },
      { id: '7-5', name: 'Eyebrow Threading' },
      { id: '7-6', name: 'Henna Artists' },
      { id: '7-7', name: 'Fitness Centers' },
      { id: '7-8', name: 'Yoga Studios' },
    ],
  },
  {
    id: '8',
    name: 'Entertainment & Events',
    icon: 'celebration',
    color: COLORS.primary,
    description: 'Event planning, entertainment, music, and cultural services',
    subcategories: [
      { id: '8-1', name: 'Wedding Planners' },
      { id: '8-2', name: 'DJ Services' },
      { id: '8-3', name: 'Photography' },
      { id: '8-4', name: 'Videography' },
      { id: '8-5', name: 'Musicians' },
      { id: '8-6', name: 'Dance Groups' },
      { id: '8-7', name: 'Event Venues' },
      { id: '8-8', name: 'Decorators' },
    ],
  },
  {
    id: '9',
    name: 'Automotive Services',
    icon: 'directions-car',
    color: COLORS.secondary,
    description: 'Car repairs, mechanics, and automotive services',
    subcategories: [
      { id: '9-1', name: 'Mechanics' },
      { id: '9-2', name: 'Car Dealers' },
      { id: '9-3', name: 'Auto Parts' },
      { id: '9-4', name: 'Car Wash' },
      { id: '9-5', name: 'Tyre Services' },
      { id: '9-6', name: 'Auto Insurance' },
    ],
  },
  {
    id: '10',
    name: 'Home & Garden',
    icon: 'home',
    color: COLORS.primary,
    description: 'Construction, renovation, gardening, and home services',
    subcategories: [
      { id: '10-1', name: 'Construction' },
      { id: '10-2', name: 'Plumbing' },
      { id: '10-3', name: 'Electrical' },
      { id: '10-4', name: 'Painting' },
      { id: '10-5', name: 'Gardening' },
      { id: '10-6', name: 'Cleaning Services' },
      { id: '10-7', name: 'Interior Design' },
      { id: '10-8', name: 'Furniture' },
    ],
  },
  {
    id: '11',
    name: 'Travel & Tourism',
    icon: 'flight',
    color: COLORS.secondary,
    description: 'Travel agencies, tours, and tourism services',
    subcategories: [
      { id: '11-1', name: 'Travel Agents' },
      { id: '11-2', name: 'Tour Operators' },
      { id: '11-3', name: 'Hotels & Accommodation' },
      { id: '11-4', name: 'Car Rentals' },
      { id: '11-5', name: 'Visa Services' },
    ],
  },
  {
    id: '12',
    name: 'Technology & IT',
    icon: 'computer',
    color: COLORS.primary,
    description: 'IT services, software development, and tech support',
    subcategories: [
      { id: '12-1', name: 'Software Development' },
      { id: '12-2', name: 'Web Design' },
      { id: '12-3', name: 'IT Support' },
      { id: '12-4', name: 'Mobile Repair' },
      { id: '12-5', name: 'Computer Services' },
    ],
  },
];

export const getFeaturedCategories = (): Category[] => {
  return categories.filter(category => category.featured);
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(category => category.id === id);
};

export const getSubcategoriesByCategoryId = (categoryId: string): SubCategory[] => {
  const category = getCategoryById(categoryId);
  return category ? category.subcategories : [];
}; 
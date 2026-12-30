export type ItemCategory =
  | 'Engineering Textbooks'
  | 'General Books'
  | 'Scientific Calculators'
  | 'Lab Equipment'
  | 'Lab Coats'
  | 'Electronics'
  | 'Stationery'
  | 'College Accessories'
  | 'Other Essentials';

export type ItemCondition = 'New' | 'Like New' | 'Good' | 'Fair';

export type ListingType = 'Donate' | 'Exchange' | 'Resale';

export type ItemStatus = 'AVAILABLE' | 'REQUESTED' | 'ACCEPTED' | 'HANDED OVER';

export interface EcoImpact {
  co2SavedKg: number;
  wasteDivertedKg: number;
  moneySavedEstimate: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  college: string;
  major: string;
  graduationYear: string;
  role: 'student' | 'admin';
  verified: boolean;
  avatar: string;
  studentId: string;
  itemsListedCount: number;
  exchangesCompleted: number;
  moneySaved: number;
  ecoPoints: number;
  trustScore: number; // 0 to 5
  joinedDate: string;
}

export interface Item {
  id: string;
  title: string;
  category: ItemCategory;
  description: string;
  condition: ItemCondition;
  listingType: ListingType;
  price?: number; // 0 or undefined for Donate / Exchange
  desiredExchangeFor?: string; // e.g. "Looking for TI-84 or Chem Molecular Kit"
  images: string[];
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  ownerCollege: string;
  ownerMajor: string;
  ownerRating: number;
  pickupLocation: string;
  status: ItemStatus;
  createdAt: string;
  savedCount: number;
  ecoSavings: EcoImpact;
  isReported?: boolean;
}

export type RequestStatus = 'REQUESTED' | 'ACCEPTED' | 'REJECTED' | 'HANDED OVER' | 'CANCELLED';

export interface ExchangeRequest {
  id: string;
  itemId: string;
  itemTitle: string;
  itemCategory: ItemCategory;
  itemImage: string;
  itemPrice?: number;
  listingType: ListingType;
  requesterId: string;
  requesterName: string;
  requesterAvatar: string;
  requesterMajor: string;
  ownerId: string;
  ownerName: string;
  status: RequestStatus;
  message: string;
  preferredPickupSlot: string;
  pickupLocation: string;
  handoverPin: string; // 4-digit code generated upon ACCEPTED
  requestedAt: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'request_received' | 'request_accepted' | 'request_rejected' | 'item_handed_over' | 'eco_milestone';
  createdAt: string;
  read: boolean;
  relatedRequestId?: string;
  relatedItemId?: string;
}

export interface ReportedListing {
  id: string;
  itemId: string;
  itemTitle: string;
  reporterId: string;
  reporterName: string;
  reason: 'Misleading Condition' | 'Commercial Reseller' | 'Prohibited / Inappropriate' | 'Unresponsive Owner' | 'Other';
  details: string;
  reportedAt: string;
  status: 'PENDING' | 'DISMISSED' | 'REMOVED';
}

export interface SustainabilityMetrics {
  totalItemsReused: number;
  co2SavedKg: number;
  wasteDivertedKg: number;
  totalMoneySavedUSD: number;
  activeStudents: number;
  sdg12PledgesCount: number;
  isSampleData: boolean; // Always explicit
}

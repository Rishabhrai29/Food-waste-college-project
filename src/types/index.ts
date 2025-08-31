export interface User {
  id: string;
  email: string;
  name: string;
  role: 'restaurant' | 'ngo' | 'admin';
  organization: string;
  phone?: string;
  address?: string;
}

export interface FoodDonation {
  id: string;
  restaurantId: string;
  restaurantName: string;
  foodType: string;
  quantity: number;
  description: string;
  expiryTime: string;
  location: string;
  status: 'available' | 'claimed' | 'completed';
  claimedBy?: string;
  claimedByName?: string;
  createdAt: string;
  imageUrl?: string;
}

export interface Activity {
  id: string;
  type: 'donation_posted' | 'donation_claimed' | 'donation_completed';
  description: string;
  timestamp: string;
  donationId: string;
  userId: string;
  userName: string;
}
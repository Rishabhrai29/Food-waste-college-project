import { FoodDonation, Activity } from '../types';

export const getDonations = (): FoodDonation[] => {
  return JSON.parse(localStorage.getItem('donations') || '[]');
};

export const saveDonation = (donation: Omit<FoodDonation, 'id' | 'createdAt'>): FoodDonation => {
  const donations = getDonations();
  const newDonation: FoodDonation = {
    ...donation,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  
  donations.push(newDonation);
  localStorage.setItem('donations', JSON.stringify(donations));
  
  // Log activity
  logActivity({
    type: 'donation_posted',
    description: `New food donation posted: ${donation.foodType}`,
    donationId: newDonation.id,
    userId: donation.restaurantId,
    userName: donation.restaurantName,
  });
  
  return newDonation;
};

export const updateDonation = (id: string, updates: Partial<FoodDonation>): void => {
  const donations = getDonations();
  const index = donations.findIndex(d => d.id === id);
  if (index !== -1) {
    donations[index] = { ...donations[index], ...updates };
    localStorage.setItem('donations', JSON.stringify(donations));
  }
};

export const getActivities = (): Activity[] => {
  return JSON.parse(localStorage.getItem('activities') || '[]');
};

export const logActivity = (activity: Omit<Activity, 'id' | 'timestamp'>): void => {
  const activities = getActivities();
  const newActivity: Activity = {
    ...activity,
    id: Date.now().toString(),
    timestamp: new Date().toISOString(),
  };
  
  activities.unshift(newActivity);
  // Keep only the last 100 activities
  if (activities.length > 100) {
    activities.splice(100);
  }
  
  localStorage.setItem('activities', JSON.stringify(activities));
};

// Initialize demo data
export const initializeDemoData = () => {
  if (!localStorage.getItem('demoInitialized')) {
    // Demo users
    const demoUsers = [
      {
        id: '1',
        email: 'admin@foodwaste.com',
        password: 'admin123',
        name: 'Admin User',
        role: 'admin',
        organization: 'Food Waste Management System'
      },
      {
        id: '2',
        email: 'restaurant@demo.com',
        password: 'restaurant123',
        name: 'John Smith',
        role: 'restaurant',
        organization: 'Green Bistro',
        phone: '+1-555-0123',
        address: '123 Food Street, City'
      },
      {
        id: '3',
        email: 'ngo@demo.com',
        password: 'ngo123',
        name: 'Sarah Johnson',
        role: 'ngo',
        organization: 'Hunger Relief Foundation',
        phone: '+1-555-0456',
        address: '456 Help Avenue, City'
      }
    ];
    
    localStorage.setItem('users', JSON.stringify(demoUsers));
    
    // Demo donations
    const demoDonations: FoodDonation[] = [
      {
        id: '1',
        restaurantId: '2',
        restaurantName: 'Green Bistro',
        foodType: 'Fresh Vegetables',
        quantity: 20,
        description: 'Mixed fresh vegetables including carrots, broccoli, and lettuce',
        expiryTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        location: '123 Food Street, City',
        status: 'available',
        createdAt: new Date().toISOString(),
        imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=600&fit=crop'
      },
      {
        id: '2',
        restaurantId: '2',
        restaurantName: 'Green Bistro',
        foodType: 'Prepared Meals',
        quantity: 15,
        description: 'Vegetarian pasta meals, ready to eat',
        expiryTime: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
        location: '123 Food Street, City',
        status: 'claimed',
        claimedBy: '3',
        claimedByName: 'Hunger Relief Foundation',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        imageUrl: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=800&h=600&fit=crop'
      }
    ];
    
    localStorage.setItem('donations', JSON.stringify(demoDonations));
    localStorage.setItem('demoInitialized', 'true');
  }
};
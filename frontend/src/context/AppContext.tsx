import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Item,
  User,
  ExchangeRequest,
  NotificationItem,
  ReportedListing,
  SustainabilityMetrics,
  ItemCategory,
  ItemCondition,
  ListingType,
  RequestStatus
} from '../types';
import {
  dataService,
  DEMO_USERS,
  CATEGORIES
} from '../services/dataService';

interface AppContextType {
  currentUser: User;
  switchUser: (userId: string) => void;
  items: Item[];
  requests: ExchangeRequest[];
  notifications: NotificationItem[];
  reports: ReportedListing[];
  metrics: SustainabilityMetrics;
  savedItemIds: string[];
  
  // Navigation & Views
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedCondition: string;
  setSelectedCondition: (cond: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  
  // Modals & Drawers
  selectedItemForDetail: Item | null;
  setSelectedItemForDetail: (item: Item | null) => void;
  selectedItemForRequest: Item | null;
  setSelectedItemForRequest: (item: Item | null) => void;
  isAddItemOpen: boolean;
  setIsAddItemOpen: (open: boolean) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isReportModalOpen: boolean;
  setIsReportModalOpen: (open: boolean) => void;
  itemToReport: Item | null;
  setItemToReport: (item: Item | null) => void;
  isHandoverModalOpen: boolean;
  setIsHandoverModalOpen: (open: boolean) => void;
  activeHandoverRequest: ExchangeRequest | null;
  setActiveHandoverRequest: (req: ExchangeRequest | null) => void;
  isFutureScopeModalOpen: boolean;
  setIsFutureScopeModalOpen: (open: boolean) => void;
  isArchitectureModalOpen: boolean;
  setIsArchitectureModalOpen: (open: boolean) => void;

  // Actions
  addNewItem: (itemData: {
    title: string;
    category: ItemCategory;
    description: string;
    condition: ItemCondition;
    listingType: ListingType;
    price?: number;
    desiredExchangeFor?: string;
    images: string[];
    pickupLocation: string;
  }) => Item;
  
  submitRequest: (itemId: string, message: string, preferredPickupSlot: string) => boolean;
  updateRequestStatus: (requestId: string, newStatus: RequestStatus) => void;
  verifyHandoverPin: (requestId: string, pin: string) => { success: boolean; message: string };
  toggleSaveItem: (itemId: string) => void;
  reportItem: (itemId: string, reason: any, details: string) => void;
  resolveReport: (reportId: string, action: 'DISMISS' | 'REMOVE') => void;
  deleteItem: (itemId: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  resetAllData: () => void;
  runNaturalLanguageAIQuery: (query: string) => void;
  triggerSuccessCelebration: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => dataService.getUsers());
  const [currentUser, setCurrentUser] = useState<User>(() => users[0] || DEMO_USERS[0]);
  const [items, setItems] = useState<Item[]>(() => dataService.getItems());
  const [requests, setRequests] = useState<ExchangeRequest[]>(() => dataService.getRequests());
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => dataService.getNotifications());
  const [reports, setReports] = useState<ReportedListing[]>(() => dataService.getReports());
  const [metrics, setMetrics] = useState<SustainabilityMetrics>(() => dataService.getMetrics());
  const [savedItemIds, setSavedItemIds] = useState<string[]>(() => dataService.getSavedItemIds(currentUser.id));

  // View States
  const [activeTab, setActiveTab] = useState<string>('landing');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('newest');

  // Modals
  const [selectedItemForDetail, setSelectedItemForDetail] = useState<Item | null>(null);
  const [selectedItemForRequest, setSelectedItemForRequest] = useState<Item | null>(null);
  const [isAddItemOpen, setIsAddItemOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [itemToReport, setItemToReport] = useState<Item | null>(null);
  const [isHandoverModalOpen, setIsHandoverModalOpen] = useState<boolean>(false);
  const [activeHandoverRequest, setActiveHandoverRequest] = useState<ExchangeRequest | null>(null);
  const [isFutureScopeModalOpen, setIsFutureScopeModalOpen] = useState<boolean>(false);
  const [isArchitectureModalOpen, setIsArchitectureModalOpen] = useState<boolean>(false);

  // Sync saved items when current user changes
  useEffect(() => {
    setSavedItemIds(dataService.getSavedItemIds(currentUser.id));
  }, [currentUser.id]);

  const switchUser = (userId: string) => {
    const found = users.find(u => u.id === userId) || DEMO_USERS.find(u => u.id === userId);
    if (found) {
      setCurrentUser(found);
    }
  };

  const triggerSuccessCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#39FF14', '#A3FF6F', '#ffffff', '#10b981']
      });
    } catch {
      // fallback safe
    }
  };

  // Add Item
  const addNewItem = (itemData: {
    title: string;
    category: ItemCategory;
    description: string;
    condition: ItemCondition;
    listingType: ListingType;
    price?: number;
    desiredExchangeFor?: string;
    images: string[];
    pickupLocation: string;
  }): Item => {
    const defaultImg = 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80';
    const finalImages = itemData.images.length > 0 ? itemData.images : [defaultImg];

    const newItem: Item = {
      id: `item-${Date.now()}`,
      title: itemData.title,
      category: itemData.category,
      description: itemData.description,
      condition: itemData.condition,
      listingType: itemData.listingType,
      price: itemData.listingType === 'Resale' ? (itemData.price || 15) : 0,
      desiredExchangeFor: itemData.desiredExchangeFor,
      images: finalImages,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerAvatar: currentUser.avatar,
      ownerCollege: currentUser.college,
      ownerMajor: currentUser.major,
      ownerRating: currentUser.trustScore,
      pickupLocation: itemData.pickupLocation,
      status: 'AVAILABLE',
      createdAt: new Date().toISOString(),
      savedCount: 0,
      ecoSavings: {
        co2SavedKg: itemData.category === 'Engineering Textbooks' ? 11.5 : 6.5,
        wasteDivertedKg: itemData.category === 'Engineering Textbooks' ? 1.8 : 0.45,
        moneySavedEstimate: itemData.price ? Math.max(itemData.price * 1.8, 30) : 40
      }
    };

    const updatedItems = [newItem, ...items];
    setItems(updatedItems);
    dataService.saveItems(updatedItems);

    // Update user listing count
    const updatedUser = {
      ...currentUser,
      itemsListedCount: currentUser.itemsListedCount + 1,
      ecoPoints: currentUser.ecoPoints + 25
    };
    setCurrentUser(updatedUser);
    const updatedUsers = users.map(u => u.id === currentUser.id ? updatedUser : u);
    setUsers(updatedUsers);
    dataService.saveUsers(updatedUsers);

    // Notify user
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: currentUser.id,
      title: 'Item Listed Successfully!',
      message: `"${newItem.title}" is now visible to the entire campus community.`,
      type: 'eco_milestone',
      createdAt: new Date().toISOString(),
      read: false,
      relatedItemId: newItem.id
    };
    const updatedNotifs = [newNotif, ...notifications];
    setNotifications(updatedNotifs);
    dataService.saveNotifications(updatedNotifs);

    triggerSuccessCelebration();
    return newItem;
  };

  // Submit Request
  const submitRequest = (itemId: string, message: string, preferredPickupSlot: string): boolean => {
    const item = items.find(i => i.id === itemId);
    if (!item) return false;

    // Generate random 4-digit PIN for handover verification
    const randomPin = Math.floor(1000 + Math.random() * 9000).toString();

    const newReq: ExchangeRequest = {
      id: `req-${Date.now()}`,
      itemId: item.id,
      itemTitle: item.title,
      itemCategory: item.category,
      itemImage: item.images[0],
      itemPrice: item.price,
      listingType: item.listingType,
      requesterId: currentUser.id,
      requesterName: currentUser.name,
      requesterAvatar: currentUser.avatar,
      requesterMajor: currentUser.major,
      ownerId: item.ownerId,
      ownerName: item.ownerName,
      status: 'REQUESTED',
      message: message || `Hi! I would like to request "${item.title}". I can meet at ${item.pickupLocation}.`,
      preferredPickupSlot: preferredPickupSlot || 'Anytime this week',
      pickupLocation: item.pickupLocation,
      handoverPin: randomPin,
      requestedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedRequests = [newReq, ...requests];
    setRequests(updatedRequests);
    dataService.saveRequests(updatedRequests);

    // Update item status to REQUESTED
    const updatedItems = items.map(i => i.id === itemId ? { ...i, status: 'REQUESTED' as const } : i);
    setItems(updatedItems);
    dataService.saveItems(updatedItems);

    // Create Notification for the Owner
    const ownerNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: item.ownerId,
      title: 'New Reuse Request Received!',
      message: `${currentUser.name} requested "${item.title}". Tap to review and coordinate pickup.`,
      type: 'request_received',
      createdAt: new Date().toISOString(),
      read: false,
      relatedRequestId: newReq.id,
      relatedItemId: item.id
    };
    const updatedNotifs = [ownerNotif, ...notifications];
    setNotifications(updatedNotifs);
    dataService.saveNotifications(updatedNotifs);

    triggerSuccessCelebration();
    return true;
  };

  // Update Request Status (Accept / Reject)
  const updateRequestStatus = (requestId: string, newStatus: RequestStatus) => {
    const updatedRequests = requests.map(r => {
      if (r.id === requestId) {
        return {
          ...r,
          status: newStatus,
          updatedAt: new Date().toISOString()
        };
      }
      return r;
    });
    setRequests(updatedRequests);
    dataService.saveRequests(updatedRequests);

    const targetReq = requests.find(r => r.id === requestId);
    if (!targetReq) return;

    // Update item status accordingly
    if (newStatus === 'ACCEPTED') {
      const updatedItems = items.map(i => i.id === targetReq.itemId ? { ...i, status: 'ACCEPTED' as const } : i);
      setItems(updatedItems);
      dataService.saveItems(updatedItems);

      // Notify Requester
      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        userId: targetReq.requesterId,
        title: 'Request Accepted by Owner! 🎉',
        message: `${targetReq.ownerName} accepted your request for "${targetReq.itemTitle}". Handover PIN: ${targetReq.handoverPin}.`,
        type: 'request_accepted',
        createdAt: new Date().toISOString(),
        read: false,
        relatedRequestId: targetReq.id
      };
      const updatedNotifs = [notif, ...notifications];
      setNotifications(updatedNotifs);
      dataService.saveNotifications(updatedNotifs);
    } else if (newStatus === 'REJECTED' || newStatus === 'CANCELLED') {
      const updatedItems = items.map(i => i.id === targetReq.itemId ? { ...i, status: 'AVAILABLE' as const } : i);
      setItems(updatedItems);
      dataService.saveItems(updatedItems);
    }
  };

  // Verify Handover PIN to mark HANDED OVER
  const verifyHandoverPin = (requestId: string, pinInput: string): { success: boolean; message: string } => {
    const req = requests.find(r => r.id === requestId);
    if (!req) return { success: false, message: 'Request record not found' };

    if (req.handoverPin.trim() !== pinInput.trim()) {
      return { success: false, message: 'Incorrect 4-digit Handover PIN. Ask requester to show code from their dashboard.' };
    }

    // PIN match! Mark request as HANDED OVER
    const updatedRequests = requests.map(r => r.id === requestId ? { ...r, status: 'HANDED OVER' as const, updatedAt: new Date().toISOString() } : r);
    setRequests(updatedRequests);
    dataService.saveRequests(updatedRequests);

    // Update item to HANDED OVER
    const updatedItems = items.map(i => i.id === req.itemId ? { ...i, status: 'HANDED OVER' as const } : i);
    setItems(updatedItems);
    dataService.saveItems(updatedItems);

    // Update Platform Metrics
    const savedDollar = req.itemPrice ? (req.itemPrice > 0 ? req.itemPrice * 1.5 : 35) : 30;
    const updatedMetrics: SustainabilityMetrics = {
      ...metrics,
      totalItemsReused: metrics.totalItemsReused + 1,
      co2SavedKg: Number((metrics.co2SavedKg + 7.8).toFixed(1)),
      wasteDivertedKg: Number((metrics.wasteDivertedKg + 0.85).toFixed(1)),
      totalMoneySavedUSD: Math.round(metrics.totalMoneySavedUSD + savedDollar),
      sdg12PledgesCount: metrics.sdg12PledgesCount + 1
    };
    setMetrics(updatedMetrics);
    dataService.saveMetrics(updatedMetrics);

    // Update User Stats
    const updatedUser = {
      ...currentUser,
      exchangesCompleted: currentUser.exchangesCompleted + 1,
      moneySaved: currentUser.moneySaved + savedDollar,
      ecoPoints: currentUser.ecoPoints + 60
    };
    setCurrentUser(updatedUser);

    // Dispatch Notifications
    const successNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      userId: req.requesterId,
      title: 'Handover Completed! 🌿',
      message: `Successfully verified handover of "${req.itemTitle}". You saved estimated $${savedDollar} and averted 7.8 kg CO2e!`,
      type: 'item_handed_over',
      createdAt: new Date().toISOString(),
      read: false,
      relatedRequestId: req.id
    };
    const updatedNotifs = [successNotif, ...notifications];
    setNotifications(updatedNotifs);
    dataService.saveNotifications(updatedNotifs);

    triggerSuccessCelebration();
    return { success: true, message: 'Handover verified successfully! Impact stats updated.' };
  };

  // Toggle Save Item
  const toggleSaveItem = (itemId: string) => {
    const updated = dataService.toggleSavedItemId(currentUser.id, itemId);
    setSavedItemIds(updated);

    // Update item saved count
    const updatedItems = items.map(i => {
      if (i.id === itemId) {
        return {
          ...i,
          savedCount: updated.includes(itemId) ? i.savedCount + 1 : Math.max(0, i.savedCount - 1)
        };
      }
      return i;
    });
    setItems(updatedItems);
    dataService.saveItems(updatedItems);
  };

  // Report Listing
  const reportItem = (itemId: string, reason: any, details: string) => {
    const targetItem = items.find(i => i.id === itemId);
    if (!targetItem) return;

    const newReport: ReportedListing = {
      id: `rep-${Date.now()}`,
      itemId: targetItem.id,
      itemTitle: targetItem.title,
      reporterId: currentUser.id,
      reporterName: currentUser.name,
      reason,
      details,
      reportedAt: new Date().toISOString(),
      status: 'PENDING'
    };

    const updatedReports = [newReport, ...reports];
    setReports(updatedReports);
    dataService.saveReports(updatedReports);

    // Mark item as reported
    const updatedItems = items.map(i => i.id === itemId ? { ...i, isReported: true } : i);
    setItems(updatedItems);
    dataService.saveItems(updatedItems);
  };

  // Admin Resolve Report
  const resolveReport = (reportId: string, action: 'DISMISS' | 'REMOVE') => {
    const updatedReports = reports.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          status: action === 'DISMISS' ? ('DISMISSED' as const) : ('REMOVED' as const)
        };
      }
      return r;
    });
    setReports(updatedReports);
    dataService.saveReports(updatedReports);

    if (action === 'REMOVE') {
      const rep = reports.find(r => r.id === reportId);
      if (rep) {
        deleteItem(rep.itemId);
      }
    }
  };

  // Delete Listing
  const deleteItem = (itemId: string) => {
    const updated = items.filter(i => i.id !== itemId);
    setItems(updated);
    dataService.saveItems(updated);
  };

  // Notifications
  const markNotificationAsRead = (id: string) => {
    const updated = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    setNotifications(updated);
    dataService.saveNotifications(updated);
  };

  const markAllNotificationsAsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    dataService.saveNotifications(updated);
  };

  // Reset Data
  const resetAllData = () => {
    dataService.resetToSeed();
    setItems(dataService.getItems());
    setRequests(dataService.getRequests());
    setUsers(dataService.getUsers());
    setNotifications(dataService.getNotifications());
    setReports(dataService.getReports());
    setMetrics(dataService.getMetrics());
    setCurrentUser(dataService.getUsers()[0]);
    setSavedItemIds(dataService.getSavedItemIds(dataService.getUsers()[0].id));
  };

  // Natural Language AI Search Parser
  const runNaturalLanguageAIQuery = (query: string) => {
    const q = query.toLowerCase();
    setSearchQuery(query);

    // Auto-detect intent
    if (q.includes('calculator') || q.includes('scientific') || q.includes('ti-84')) {
      setSelectedCategory('Scientific Calculators');
    } else if (q.includes('book') || q.includes('textbook') || q.includes('physics') || q.includes('algorithms')) {
      setSelectedCategory('Engineering Textbooks');
    } else if (q.includes('coat') || q.includes('apron')) {
      setSelectedCategory('Lab Coats');
    } else if (q.includes('kit') || q.includes('caliper') || q.includes('molecular')) {
      setSelectedCategory('Lab Equipment');
    } else if (q.includes('stationery') || q.includes('notebook') || q.includes('paper')) {
      setSelectedCategory('Stationery');
    } else if (q.includes('electronic') || q.includes('hub') || q.includes('arduino')) {
      setSelectedCategory('Electronics');
    } else {
      setSelectedCategory('All');
    }

    if (q.includes('free') || q.includes('donate')) {
      setSelectedType('Donate');
    } else if (q.includes('exchange') || q.includes('swap')) {
      setSelectedType('Exchange');
    } else if (q.includes('buy') || q.includes('cheap') || q.includes('resale') || q.includes('price')) {
      setSelectedType('Resale');
    }

    if (q.includes('new') || q.includes('mint')) {
      setSelectedCondition('New');
    }

    setActiveTab('explore');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        switchUser,
        items,
        requests,
        notifications,
        reports,
        metrics,
        savedItemIds,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedCondition,
        setSelectedCondition,
        selectedType,
        setSelectedType,
        sortBy,
        setSortBy,
        selectedItemForDetail,
        setSelectedItemForDetail,
        selectedItemForRequest,
        setSelectedItemForRequest,
        isAddItemOpen,
        setIsAddItemOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isReportModalOpen,
        setIsReportModalOpen,
        itemToReport,
        setItemToReport,
        isHandoverModalOpen,
        setIsHandoverModalOpen,
        activeHandoverRequest,
        setActiveHandoverRequest,
        isFutureScopeModalOpen,
        setIsFutureScopeModalOpen,
        isArchitectureModalOpen,
        setIsArchitectureModalOpen,
        addNewItem,
        submitRequest,
        updateRequestStatus,
        verifyHandoverPin,
        toggleSaveItem,
        reportItem,
        resolveReport,
        deleteItem,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        resetAllData,
        runNaturalLanguageAIQuery,
        triggerSuccessCelebration
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

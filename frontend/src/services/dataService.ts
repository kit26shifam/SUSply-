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

export const CATEGORIES: ItemCategory[] = [
  'Engineering Textbooks',
  'General Books',
  'Scientific Calculators',
  'Lab Equipment',
  'Lab Coats',
  'Electronics',
  'Stationery',
  'College Accessories',
  'Other Essentials'
];

export const CAMPUS_PICKUP_SPOTS = [
  'Central Library – Ground Floor Reception',
  'Science Quad – Atrium Cafe',
  'Engineering Block B – MakerSpace Entrance',
  'Student Activity Center (SAC) – Eco-Hub Desk',
  'North Dormitories – Main Quadrangle Clock Tower',
  'Medical Sciences Wing – Front Gate Booth'
];

export const DEMO_USERS: User[] = [
  {
    id: 'user-alex',
    name: 'Alex Rivera',
    email: 'alex.rivera@techuniv.edu',
    college: 'School of Computing & Data Sciences',
    major: 'Computer Science',
    graduationYear: '2026',
    role: 'student',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    studentId: 'CS-84920',
    itemsListedCount: 5,
    exchangesCompleted: 12,
    moneySaved: 380,
    ecoPoints: 460,
    trustScore: 4.9,
    joinedDate: 'Aug 2024'
  },
  {
    id: 'user-priya',
    name: 'Priya Sharma',
    email: 'priya.sharma@techuniv.edu',
    college: 'College of Life Sciences',
    major: 'Biotechnology & Bioengineering',
    graduationYear: '2027',
    role: 'student',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    studentId: 'BIO-29401',
    itemsListedCount: 3,
    exchangesCompleted: 8,
    moneySaved: 245,
    ecoPoints: 310,
    trustScore: 5.0,
    joinedDate: 'Jan 2025'
  },
  {
    id: 'user-marcus',
    name: 'Marcus Chen',
    email: 'marcus.chen@techuniv.edu',
    college: 'Faculty of Engineering',
    major: 'Mechanical Engineering',
    graduationYear: '2026',
    role: 'student',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    studentId: 'MECH-71049',
    itemsListedCount: 4,
    exchangesCompleted: 6,
    moneySaved: 190,
    ecoPoints: 240,
    trustScore: 4.8,
    joinedDate: 'Sep 2024'
  },
  {
    id: 'user-admin',
    name: 'Dr. Aris Thorne',
    email: 'aris.thorne@techuniv.edu',
    college: 'Campus Sustainability Office',
    major: 'Eco-Director & Platform Moderation',
    graduationYear: 'Faculty',
    role: 'admin',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80',
    studentId: 'ADMIN-001',
    itemsListedCount: 1,
    exchangesCompleted: 45,
    moneySaved: 1850,
    ecoPoints: 2100,
    trustScore: 5.0,
    joinedDate: 'Nov 2023'
  }
];

export const INITIAL_ITEMS: Item[] = [
  {
    id: 'item-1',
    title: 'Texas Instruments TI-84 Plus CE Graphing Calculator',
    category: 'Scientific Calculators',
    description: 'Color screen, fully functional rechargeable battery, preloaded with polynomial root finder & conics. Perfect for Calculus III, Linear Algebra & Stats.',
    condition: 'Like New',
    listingType: 'Resale',
    price: 38,
    desiredExchangeFor: 'Will also swap for Organic Chem kit or iPad pencil',
    images: [
      'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-marcus',
    ownerName: 'Marcus Chen',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'Faculty of Engineering',
    ownerMajor: 'Mechanical Engineering',
    ownerRating: 4.8,
    pickupLocation: 'Engineering Block B – MakerSpace Entrance',
    status: 'AVAILABLE',
    createdAt: '2026-11-08T14:30:00Z',
    savedCount: 19,
    ecoSavings: {
      co2SavedKg: 8.5,
      wasteDivertedKg: 0.35,
      moneySavedEstimate: 95
    }
  },
  {
    id: 'item-2',
    title: 'Organic Chemistry Molecular Model Student Kit (240 Pcs)',
    category: 'Lab Equipment',
    description: 'Complete ball-and-spoke kit with stereochemistry bonds, full atom set (carbon, hydrogen, nitrogen, halogen), and disassembly tool. Barely used during Chem 201.',
    condition: 'Like New',
    listingType: 'Donate',
    price: 0,
    desiredExchangeFor: undefined,
    images: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-priya',
    ownerName: 'Priya Sharma',
    ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'College of Life Sciences',
    ownerMajor: 'Biotechnology & Bioengineering',
    ownerRating: 5.0,
    pickupLocation: 'Science Quad – Atrium Cafe',
    status: 'AVAILABLE',
    createdAt: '2026-11-09T09:15:00Z',
    savedCount: 27,
    ecoSavings: {
      co2SavedKg: 5.2,
      wasteDivertedKg: 0.65,
      moneySavedEstimate: 35
    }
  },
  {
    id: 'item-3',
    title: 'Halliday & Resnick: Fundamentals of Physics (11th Extended Ed.)',
    category: 'Engineering Textbooks',
    description: 'Comprehensive physics volume with electromagnetism, quantum mechanics, and thermodynamics. Crisp pages, zero highlight markings, includes online formula cheat sheets.',
    condition: 'Good',
    listingType: 'Exchange',
    desiredExchangeFor: 'Operating Systems (Silberschatz) or Algorithms (CLRS)',
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-alex',
    ownerName: 'Alex Rivera',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'School of Computing & Data Sciences',
    ownerMajor: 'Computer Science',
    ownerRating: 4.9,
    pickupLocation: 'Central Library – Ground Floor Reception',
    status: 'AVAILABLE',
    createdAt: '2026-11-07T11:20:00Z',
    savedCount: 14,
    ecoSavings: {
      co2SavedKg: 12.0,
      wasteDivertedKg: 2.1,
      moneySavedEstimate: 120
    }
  },
  {
    id: 'item-4',
    title: '100% Cotton Heavyweight White Lab Coat (Unisex Medium)',
    category: 'Lab Coats',
    description: 'Standard OSHA & university certified chemistry/biology lab coat with snap buttons, deep pen pockets and knee length coverage. Freshly laundered & sanitised.',
    condition: 'Good',
    listingType: 'Donate',
    price: 0,
    images: [
      'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-priya',
    ownerName: 'Priya Sharma',
    ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'College of Life Sciences',
    ownerMajor: 'Biotechnology & Bioengineering',
    ownerRating: 5.0,
    pickupLocation: 'Central Library – Ground Floor Reception',
    status: 'REQUESTED',
    createdAt: '2026-11-06T16:00:00Z',
    savedCount: 8,
    ecoSavings: {
      co2SavedKg: 9.8,
      wasteDivertedKg: 0.8,
      moneySavedEstimate: 30
    }
  },
  {
    id: 'item-5',
    title: 'Arduino Uno Rev3 Ultimate Starter Kit & Sensors',
    category: 'Electronics',
    description: 'Includes genuine microcontroller board, breadboard, 60 jumper wires, ultrasonic sensor, servo motors, LCD 1602 display, and resistor packs. Ideal for Mechatronics & IoT coursework.',
    condition: 'Like New',
    listingType: 'Resale',
    price: 24,
    desiredExchangeFor: 'Raspberry Pi 4 (any RAM)',
    images: [
      'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-marcus',
    ownerName: 'Marcus Chen',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'Faculty of Engineering',
    ownerMajor: 'Mechanical Engineering',
    ownerRating: 4.8,
    pickupLocation: 'Engineering Block B – MakerSpace Entrance',
    status: 'AVAILABLE',
    createdAt: '2026-11-09T08:00:00Z',
    savedCount: 31,
    ecoSavings: {
      co2SavedKg: 14.5,
      wasteDivertedKg: 0.9,
      moneySavedEstimate: 65
    }
  },
  {
    id: 'item-6',
    title: 'Engineering Mini Drafter & Technical Drawing Board Set',
    category: 'College Accessories',
    description: 'Precision alloy clamp mini drafter with A2 waterproof carry bag, French curves, set squares, and stainless steel ruler. Clean calibration.',
    condition: 'Good',
    listingType: 'Donate',
    price: 0,
    images: [
      'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-alex',
    ownerName: 'Alex Rivera',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'School of Computing & Data Sciences',
    ownerMajor: 'Computer Science',
    ownerRating: 4.9,
    pickupLocation: 'Student Activity Center (SAC) – Eco-Hub Desk',
    status: 'AVAILABLE',
    createdAt: '2026-11-05T12:00:00Z',
    savedCount: 11,
    ecoSavings: {
      co2SavedKg: 7.0,
      wasteDivertedKg: 1.5,
      moneySavedEstimate: 40
    }
  },
  {
    id: 'item-7',
    title: 'Casio fx-991EX ClassWiz High-Precision Scientific Calculator',
    category: 'Scientific Calculators',
    description: '552 functions, natural textbook display, QR code equation visualizer, matrix calculation up to 4x4. Approved for all semester exams.',
    condition: 'Like New',
    listingType: 'Resale',
    price: 18,
    images: [
      'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-alex',
    ownerName: 'Alex Rivera',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'School of Computing & Data Sciences',
    ownerMajor: 'Computer Science',
    ownerRating: 4.9,
    pickupLocation: 'Central Library – Ground Floor Reception',
    status: 'ACCEPTED',
    createdAt: '2026-11-04T10:15:00Z',
    savedCount: 23,
    ecoSavings: {
      co2SavedKg: 4.8,
      wasteDivertedKg: 0.22,
      moneySavedEstimate: 32
    }
  },
  {
    id: 'item-8',
    title: 'Anker 7-in-1 Dual USB-C Hub (4K HDMI, 100W PD, SD Reader)',
    category: 'Electronics',
    description: 'Sleek space grey aluminum hub. Perfect for connecting dual monitors, mouse, flash drives and projector in lecture halls. Works seamlessly with Mac & Windows.',
    condition: 'Like New',
    listingType: 'Resale',
    price: 22,
    images: [
      'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-priya',
    ownerName: 'Priya Sharma',
    ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'College of Life Sciences',
    ownerMajor: 'Biotechnology & Bioengineering',
    ownerRating: 5.0,
    pickupLocation: 'Science Quad – Atrium Cafe',
    status: 'AVAILABLE',
    createdAt: '2026-11-09T18:40:00Z',
    savedCount: 16,
    ecoSavings: {
      co2SavedKg: 6.2,
      wasteDivertedKg: 0.18,
      moneySavedEstimate: 45
    }
  },
  {
    id: 'item-9',
    title: 'Introduction to Algorithms (CLRS 3rd Edition Hardcover)',
    category: 'Engineering Textbooks',
    description: 'The definitive computer science bible on algorithms, dynamic programming, and graph theory. Clean pages, no torn corners. Free MIT open-courseware notes included.',
    condition: 'Good',
    listingType: 'Exchange',
    desiredExchangeFor: 'Deep Learning with Python or Computer Architecture',
    images: [
      'https://images.unsplash.com/photo-1532012164546-f432f2e3777a?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-marcus',
    ownerName: 'Marcus Chen',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'Faculty of Engineering',
    ownerMajor: 'Mechanical Engineering',
    ownerRating: 4.8,
    pickupLocation: 'North Dormitories – Main Quadrangle Clock Tower',
    status: 'AVAILABLE',
    createdAt: '2026-11-08T09:30:00Z',
    savedCount: 42,
    ecoSavings: {
      co2SavedKg: 13.4,
      wasteDivertedKg: 2.4,
      moneySavedEstimate: 110
    }
  },
  {
    id: 'item-10',
    title: 'Digital Vernier Caliper (Stainless Steel 0.01mm Precision)',
    category: 'Lab Equipment',
    description: 'Zero calibration button, inch/metric instant conversion, extra LR44 battery and protective molded hardcase. Ideal for physics lab measurements.',
    condition: 'Like New',
    listingType: 'Resale',
    price: 15,
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-marcus',
    ownerName: 'Marcus Chen',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'Faculty of Engineering',
    ownerMajor: 'Mechanical Engineering',
    ownerRating: 4.8,
    pickupLocation: 'Engineering Block B – MakerSpace Entrance',
    status: 'AVAILABLE',
    createdAt: '2026-11-07T14:10:00Z',
    savedCount: 7,
    ecoSavings: {
      co2SavedKg: 4.1,
      wasteDivertedKg: 0.4,
      moneySavedEstimate: 28
    }
  },
  {
    id: 'item-11',
    title: 'Cornell Dot-Grid Study Notebooks Bundle (Pack of 4 Unused)',
    category: 'Stationery',
    description: 'High quality 100gsm bleed-resistant paper with side summary columns. Perfect for lecture notes and active recall studying.',
    condition: 'New',
    listingType: 'Donate',
    price: 0,
    images: [
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-alex',
    ownerName: 'Alex Rivera',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'School of Computing & Data Sciences',
    ownerMajor: 'Computer Science',
    ownerRating: 4.9,
    pickupLocation: 'Central Library – Ground Floor Reception',
    status: 'AVAILABLE',
    createdAt: '2026-11-09T12:00:00Z',
    savedCount: 15,
    ecoSavings: {
      co2SavedKg: 2.8,
      wasteDivertedKg: 0.9,
      moneySavedEstimate: 22
    }
  },
  {
    id: 'item-12',
    title: 'Ergonomic Laptop Riser Stand (Ventilated Aluminum)',
    category: 'Other Essentials',
    description: 'Adjustable angle riser, reduces neck strain during long coding & writing sessions. Folds flat to fit in standard campus backpack.',
    condition: 'Good',
    listingType: 'Resale',
    price: 14,
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&auto=format&fit=crop&q=80'
    ],
    ownerId: 'user-priya',
    ownerName: 'Priya Sharma',
    ownerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    ownerCollege: 'College of Life Sciences',
    ownerMajor: 'Biotechnology & Bioengineering',
    ownerRating: 5.0,
    pickupLocation: 'Student Activity Center (SAC) – Eco-Hub Desk',
    status: 'AVAILABLE',
    createdAt: '2026-11-08T17:25:00Z',
    savedCount: 18,
    ecoSavings: {
      co2SavedKg: 5.5,
      wasteDivertedKg: 0.7,
      moneySavedEstimate: 30
    }
  }
];

export const INITIAL_REQUESTS: ExchangeRequest[] = [
  {
    id: 'req-101',
    itemId: 'item-7',
    itemTitle: 'Casio fx-991EX ClassWiz High-Precision Scientific Calculator',
    itemCategory: 'Scientific Calculators',
    itemImage: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80',
    itemPrice: 18,
    listingType: 'Resale',
    requesterId: 'user-priya',
    requesterName: 'Priya Sharma',
    requesterAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80',
    requesterMajor: 'Biotechnology & Bioengineering',
    ownerId: 'user-alex',
    ownerName: 'Alex Rivera',
    status: 'ACCEPTED',
    message: 'Hey Alex! I have an upcoming Biostatistics midterm on Friday and urgently need this calculator. Can meet at Central Library reception at 2 PM!',
    preferredPickupSlot: 'Tomorrow, 2:00 PM – 2:30 PM',
    pickupLocation: 'Central Library – Ground Floor Reception',
    handoverPin: '7492',
    requestedAt: '2026-11-09T10:00:00Z',
    updatedAt: '2026-11-09T11:15:00Z'
  },
  {
    id: 'req-102',
    itemId: 'item-4',
    itemTitle: '100% Cotton Heavyweight White Lab Coat (Unisex Medium)',
    itemCategory: 'Lab Coats',
    itemImage: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&auto=format&fit=crop&q=80',
    itemPrice: 0,
    listingType: 'Donate',
    requesterId: 'user-alex',
    requesterName: 'Alex Rivera',
    requesterAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    requesterMajor: 'Computer Science',
    ownerId: 'user-priya',
    ownerName: 'Priya Sharma',
    status: 'REQUESTED',
    message: 'Hi Priya! Taking an elective Chemistry lab this term and would love to reuse this coat instead of buying new synthetic gear. Thanks for donating!',
    preferredPickupSlot: 'Wednesday 11:00 AM',
    pickupLocation: 'Central Library – Ground Floor Reception',
    handoverPin: '4183',
    requestedAt: '2026-11-09T15:20:00Z',
    updatedAt: '2026-11-09T15:20:00Z'
  },
  {
    id: 'req-103',
    itemId: 'item-1',
    itemTitle: 'Texas Instruments TI-84 Plus CE Graphing Calculator',
    itemCategory: 'Scientific Calculators',
    itemImage: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80',
    itemPrice: 38,
    listingType: 'Resale',
    requesterId: 'user-alex',
    requesterName: 'Alex Rivera',
    requesterAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    requesterMajor: 'Computer Science',
    ownerId: 'user-marcus',
    ownerName: 'Marcus Chen',
    status: 'HANDED OVER',
    message: 'Hi Marcus! Need the graphing capability for differential equations. Can do $38 cash or UPI at the MakerSpace.',
    preferredPickupSlot: 'Completed Yesterday',
    pickupLocation: 'Engineering Block B – MakerSpace Entrance',
    handoverPin: '9301',
    requestedAt: '2026-11-07T08:30:00Z',
    updatedAt: '2026-11-08T16:00:00Z'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    userId: 'user-alex',
    title: 'Exchange Request Accepted!',
    message: 'Priya accepted your request for Casio fx-991EX. Handover PIN: 7492. Meet at Central Library.',
    type: 'request_accepted',
    createdAt: '2026-11-09T11:15:00Z',
    read: false,
    relatedRequestId: 'req-101'
  },
  {
    id: 'notif-2',
    userId: 'user-priya',
    title: 'New Reuse Request Received',
    message: 'Alex requested your 100% Cotton Lab Coat. Tap to review pickup time and confirm.',
    type: 'request_received',
    createdAt: '2026-11-09T15:20:00Z',
    read: false,
    relatedRequestId: 'req-102'
  },
  {
    id: 'notif-3',
    userId: 'user-alex',
    title: 'Campus Sustainability Milestone!',
    message: 'Congratulations! Your campus community reached 1,420 kg CO2e averted this semester. Keep passing it on!',
    type: 'eco_milestone',
    createdAt: '2026-11-09T08:00:00Z',
    read: true
  }
];

export const INITIAL_REPORTS: ReportedListing[] = [
  {
    id: 'rep-1',
    itemId: 'item-3',
    itemTitle: 'Halliday & Resnick: Fundamentals of Physics (11th Extended Ed.)',
    reporterId: 'user-marcus',
    reporterName: 'Marcus Chen',
    reason: 'Misleading Condition',
    details: 'Owner noted Like New, but previous photos showed slight spine crease. Verification requested.',
    reportedAt: '2026-11-08T18:00:00Z',
    status: 'PENDING'
  }
];

export const INITIAL_SUSTAINABILITY: SustainabilityMetrics = {
  totalItemsReused: 842,
  co2SavedKg: 3840,
  wasteDivertedKg: 1210,
  totalMoneySavedUSD: 41920,
  activeStudents: 1680,
  sdg12PledgesCount: 924,
  isSampleData: true // Sample data label per instruction
};

// LocalStorage Manager with fallback
class DataStorage {
  private static prefix = 'susply_v1_';

  private static get<T>(key: string, fallback: T): T {
    try {
      const item = localStorage.getItem(this.prefix + key);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  }

  private static set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(value));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }

  // Items
  static getItems(): Item[] {
    return this.get<Item[]>('items', INITIAL_ITEMS);
  }

  static saveItems(items: Item[]): void {
    this.set('items', items);
  }

  // Requests
  static getRequests(): ExchangeRequest[] {
    return this.get<ExchangeRequest[]>('requests', INITIAL_REQUESTS);
  }

  static saveRequests(requests: ExchangeRequest[]): void {
    this.set('requests', requests);
  }

  // Users
  static getUsers(): User[] {
    return this.get<User[]>('users', DEMO_USERS);
  }

  static saveUsers(users: User[]): void {
    this.set('users', users);
  }

  // Notifications
  static getNotifications(): NotificationItem[] {
    return this.get<NotificationItem[]>('notifications', INITIAL_NOTIFICATIONS);
  }

  static saveNotifications(notifs: NotificationItem[]): void {
    this.set('notifications', notifs);
  }

  // Reports
  static getReports(): ReportedListing[] {
    return this.get<ReportedListing[]>('reports', INITIAL_REPORTS);
  }

  static saveReports(reports: ReportedListing[]): void {
    this.set('reports', reports);
  }

  // Sustainability Metrics
  static getMetrics(): SustainabilityMetrics {
    return this.get<SustainabilityMetrics>('metrics', INITIAL_SUSTAINABILITY);
  }

  static saveMetrics(metrics: SustainabilityMetrics): void {
    this.set('metrics', metrics);
  }

  // Saved items for a user
  static getSavedItemIds(userId: string): string[] {
    return this.get<string[]>(`saved_${userId}`, ['item-1', 'item-3']);
  }

  static toggleSavedItemId(userId: string, itemId: string): string[] {
    const list = this.getSavedItemIds(userId);
    const updated = list.includes(itemId)
      ? list.filter(id => id !== itemId)
      : [...list, itemId];
    this.set(`saved_${userId}`, updated);
    return updated;
  }

  // Reset to initial seed
  static resetToSeed(): void {
    this.set('items', INITIAL_ITEMS);
    this.set('requests', INITIAL_REQUESTS);
    this.set('users', DEMO_USERS);
    this.set('notifications', INITIAL_NOTIFICATIONS);
    this.set('reports', INITIAL_REPORTS);
    this.set('metrics', INITIAL_SUSTAINABILITY);
  }
}

export const dataService = DataStorage;

// AI Smart Suggestion Helper
export function simulateAISmartAnalysis(title: string, description: string): {
  suggestedCategory: ItemCategory;
  suggestedCondition: ItemCondition;
  suggestedPriceRange: { min: number; max: number };
  estimatedCarbonOffsetKg: number;
  wasteDivertedKg: number;
  estimatedMoneySavedUSD: number;
  tags: string[];
} {
  const text = (title + ' ' + description).toLowerCase();

  let category: ItemCategory = 'Other Essentials';
  let co2 = 5.0;
  let waste = 0.5;
  let savings = 30;
  let minP = 0;
  let maxP = 25;
  let tags: string[] = ['Campus Reuse', 'Eco Friendly'];

  if (text.includes('calc') || text.includes('ti-84') || text.includes('casio') || text.includes('fx-')) {
    category = 'Scientific Calculators';
    co2 = 6.8;
    waste = 0.3;
    savings = 55;
    minP = 15;
    maxP = 45;
    tags = ['Calculus Ready', 'TI / Casio', 'Exam Permitted', 'Battery Tested'];
  } else if (text.includes('textbook') || text.includes('book') || text.includes('physics') || text.includes('calculus') || text.includes('algorithm') || text.includes('edition')) {
    category = 'Engineering Textbooks';
    co2 = 11.2;
    waste = 1.9;
    savings = 90;
    minP = 10;
    maxP = 40;
    tags = ['Textbook', 'No Highlighting', 'Syllabus Aligned', 'Hardcover'];
  } else if (text.includes('coat') || text.includes('apron')) {
    category = 'Lab Coats';
    co2 = 9.2;
    waste = 0.75;
    savings = 28;
    minP = 0;
    maxP = 12;
    tags = ['OSHA Compliant', 'Pure Cotton', 'Freshly Laundered'];
  } else if (text.includes('kit') || text.includes('molecular') || text.includes('caliper') || text.includes('beaker') || text.includes('sensor')) {
    category = 'Lab Equipment';
    co2 = 7.5;
    waste = 0.6;
    savings = 40;
    minP = 10;
    maxP = 30;
    tags = ['Lab Grade', 'All Parts Present', 'Clean Spec'];
  } else if (text.includes('hub') || text.includes('arduino') || text.includes('keyboard') || text.includes('charger') || text.includes('usb')) {
    category = 'Electronics';
    co2 = 14.0;
    waste = 0.45;
    savings = 50;
    minP = 15;
    maxP = 50;
    tags = ['Working Electronics', 'Tested', 'Energy Efficient'];
  } else if (text.includes('notebook') || text.includes('pen') || text.includes('binder') || text.includes('flashcard')) {
    category = 'Stationery';
    co2 = 3.0;
    waste = 0.8;
    savings = 18;
    minP = 0;
    maxP = 10;
    tags = ['Unused Sheets', 'College Essentials'];
  }

  let condition: ItemCondition = 'Like New';
  if (text.includes('new') || text.includes('sealed') || text.includes('unopened')) {
    condition = 'New';
  } else if (text.includes('fair') || text.includes('heavy') || text.includes('crease') || text.includes('wear')) {
    condition = 'Fair';
  } else if (text.includes('good') || text.includes('minor')) {
    condition = 'Good';
  }

  return {
    suggestedCategory: category,
    suggestedCondition: condition,
    suggestedPriceRange: { min: minP, max: maxP },
    estimatedCarbonOffsetKg: co2,
    wasteDivertedKg: waste,
    estimatedMoneySavedUSD: savings,
    tags
  };
}

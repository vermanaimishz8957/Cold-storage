// Mock data for the application

export const mockFarmer = {
  id: 'FP001',
  name: 'Ram Prasad',
  nameHi: 'राम प्रसाद',
  mobile: '9876543210',
  aadhaar: '1234-5678-9012',
  village: 'Kannauj',
  villageHi: 'कन्नौज'
};

export const mockColdStorages = [
  {
    id: 'CS001',
    name: 'Shree Ganesh Storage Kannauj',
    nameHi: 'श्री गणेश स्टोरेज कन्नौज',
    location: 'Kannauj',
    locationHi: 'कन्नौज',
    lat: 27.0514,
    lng: 79.9144,
    capacity: 5000,
    occupied: 3200,
    available: 1800,
    ratePerQuintal: 240,
    rating: 4.5,
    chambers: 8,
    facilities: ['Temperature Control', 'Humidity Control', '24/7 Security'],
    facilitiesHi: ['तापमान नियंत्रण', 'आर्द्रता नियंत्रण', '24/7 सुरक्षा']
  },
  {
    id: 'CS002',
    name: 'Agra Modern Cold Storage',
    nameHi: 'आगरा आधुनिक कोल्ड स्टोरेज',
    location: 'Agra',
    locationHi: 'आगरा',
    lat: 27.1767,
    lng: 78.0081,
    capacity: 8000,
    occupied: 6500,
    available: 1500,
    ratePerQuintal: 280,
    rating: 4.7,
    chambers: 12,
    facilities: ['Modern Equipment', 'Pest Control', 'Insurance Available'],
    facilitiesHi: ['आधुनिक उपकरण', 'कीट नियंत्रण', 'बीमा उपलब्ध']
  },
  {
    id: 'CS003',
    name: 'Mathura Farmers Storage',
    nameHi: 'मथुरा किसान स्टोरेज',
    location: 'Mathura',
    locationHi: 'मथुरा',
    lat: 27.4924,
    lng: 77.6737,
    capacity: 3500,
    occupied: 2100,
    available: 1400,
    ratePerQuintal: 220,
    rating: 4.3,
    chambers: 6,
    facilities: ['Good Ventilation', 'Easy Access', 'Quality Monitoring'],
    facilitiesHi: ['अच्छा वेंटिलेशन', 'आसान पहुंच', 'गुणवत्ता निगरानी']
  }
];

export const mockBookings = [
  {
    id: 'BK001',
    farmerId: 'FP001',
    storageId: 'CS001',
    storageName: 'Shree Ganesh Storage Kannauj',
    storageNameHi: 'श्री गणेश स्टोरेज कन्नौज',
    bags: 150,
    commodity: 'Table Potato',
    commodityHi: 'टेबल आलू',
    startDate: '2025-11-15',
    duration: 4,
    ratePerQuintal: 240,
    totalCost: 144000,
    status: 'active',
    daysStored: 51
  },
  {
    id: 'BK002',
    farmerId: 'FP001',
    storageId: 'CS002',
    storageName: 'Agra Modern Cold Storage',
    storageNameHi: 'आगरा आधुनिक कोल्ड स्टोरेज',
    bags: 80,
    commodity: 'Seed Potato',
    commodityHi: 'बीज आलू',
    startDate: '2025-12-01',
    duration: 3,
    ratePerQuintal: 280,
    totalCost: 67200,
    status: 'active',
    daysStored: 35
  }
];

export const mockListings = [
  {
    id: 'LT001',
    farmerId: 'FP001',
    lotId: 'BK001',
    commodity: 'Table Potato',
    commodityHi: 'टेबल आलू',
    quantity: 150,
    expectedPrice: 1800,
    status: 'active',
    offers: [
      {
        id: 'OF001',
        buyerName: 'Kirana Traders Pvt Ltd',
        buyerNameHi: 'किराना ट्रेडर्स प्रा लि',
        quantity: 150,
        pricePerQuintal: 1750,
        status: 'pending'
      },
      {
        id: 'OF002',
        buyerName: 'Vegetable Market Delhi',
        buyerNameHi: 'सब्जी मंडी दिल्ली',
        quantity: 100,
        pricePerQuintal: 1820,
        status: 'pending'
      }
    ]
  }
];

export const mockChambers = [
  { id: 1, capacity: 625, occupied: 400, occupancy: 64, temp: -2 },
  { id: 2, capacity: 625, occupied: 625, occupancy: 100, temp: -2 },
  { id: 3, capacity: 625, occupied: 450, occupancy: 72, temp: -1 },
  { id: 4, capacity: 625, occupied: 380, occupancy: 61, temp: -2 },
  { id: 5, capacity: 625, occupied: 500, occupancy: 80, temp: -2 },
  { id: 6, capacity: 625, occupied: 320, occupancy: 51, temp: -1 },
  { id: 7, capacity: 625, occupied: 425, occupancy: 68, temp: -2 },
  { id: 8, capacity: 625, occupied: 100, occupancy: 16, temp: -2 },
];

export const commodityTypes = [
  { value: 'table_potato', labelEn: 'Table Potato', labelHi: 'टेबल आलू' },
  { value: 'seed_potato', labelEn: 'Seed Potato', labelHi: 'बीज आलू' },
  { value: 'onion', labelEn: 'Onion', labelHi: 'प्याज' },
  { value: 'garlic', labelEn: 'Garlic', labelHi: 'लहसुन' },
];

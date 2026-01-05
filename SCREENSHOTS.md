# 📸 Screenshots Reference Guide

## Page Layouts

### 1. FarmerLogin (`/login`)
```
┌─────────────────────────┐
│  [हिं] Language Toggle  │
│                         │
│      [📦 Icon]          │
│   UP Cold Storage       │
│   किसानों के लिए       │
│                         │
│  ┌───────────────────┐  │
│  │  किसान लॉगिन      │  │
│  │                   │  │
│  │ [Mobile][Aadhaar] │  │
│  │                   │  │
│  │  Enter Number     │  │
│  │  [__________]     │  │
│  │                   │  │
│  │  [Send OTP]       │  │
│  └───────────────────┘  │
│                         │
│  UP Government Support  │
└─────────────────────────┘
```

### 2. Dashboard (`/dashboard`)
```
┌─────────────────────────┐
│ Welcome, Ram Prasad [हिं]│
├─────────────────────────┤
│ [📦150] [📅2] [💰211k]  │
│  Bags   Active  Rent    │
├─────────────────────────┤
│ Quick Actions           │
│ ┌─────────────────────┐ │
│ │ 📍 Find Storage    ➜│ │
│ ├─────────────────────┤ │
│ │ 📦 My Stock        ➜│ │
│ ├─────────────────────┤ │
│ │ 📈 Sell Stock      ➜│ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ My Bookings    View All │
│ ┌─────────────────────┐ │
│ │ Shree Ganesh     📦 │ │
│ │ Table Potato        │ │
│ │ 150 bags • 51 days  │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ [🏠][📍][📦][📈]        │
└─────────────────────────┘
```

### 3. ColdStorageMap (`/map`)
```
┌─────────────────────────┐
│ ← Find Storage      [हिं]│
├─────────────────────────┤
│ 🔍 [Search location...] │
│ [All][Available][Nearby]│
├─────────────────────────┤
│ ┌───────────────────┐   │
│ │   Map View 📍     │   │
│ │     •  •  •       │   │
│ │  3 storages found │   │
│ └───────────────────┘   │
├─────────────────────────┤
│ Available Storages      │
│ ┌─────────────────────┐ │
│ │ Shree Ganesh    ⭐4.5│ │
│ │ 📍 Kannauj          │ │
│ │ 5000qt | 1800qt | ₹240│
│ │ ✓ Temp  ✓ Humidity  │ │
│ │ [Book Storage] [➜]  │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ [🏠][📍][📦][📈]        │
└─────────────────────────┘
```

### 4. BookingFlow (`/booking`)
```
┌─────────────────────────┐
│ ← Book Storage      [हिं]│
├─────────────────────────┤
│ ● ━━━ ○ ━━━ ○          │
│ Select  Bags   Payment  │
├─────────────────────────┤
│ Select Storage Facility │
│ ┌─────────────────────┐ │
│ │ ✓ Shree Ganesh      │ │
│ │   Kannauj • ₹240/qt │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │   Agra Modern       │ │
│ │   Agra • ₹280/qt    │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ [← Back]    [Next →]    │
└─────────────────────────┘

STEP 2:
┌─────────────────────────┐
│ Commodity Type          │
│ [Table Potato ▼]        │
│ Number of Bags          │
│ [150____________]       │
│ Duration (months)       │
│ [3 months ▼]            │
│ Start Date              │
│ [2026-01-15]            │
└─────────────────────────┘

STEP 3:
┌─────────────────────────┐
│ Payment Summary         │
│ ┌─────────────────────┐ │
│ │ 150 bags × ₹240     │ │
│ │ × 3 months          │ │
│ │ Total: ₹108,000     │ │
│ └─────────────────────┘ │
│ Select Payment Method   │
│ [💳 UPI / Debit Card]  │ │
│ [🏦 Net Banking]       │ │
│ [💵 Pay at Storage]    │ │
│ [Pay Now]               │
└─────────────────────────┘
```

### 5. MyStock (`/stock`)
```
┌─────────────────────────┐
│ My Stock            [हिं]│
├─────────────────────────┤
│ [📦 230]    [📅 43]     │
│ Total Bags  Avg Days    │
├─────────────────────────┤
│ Active Lots             │
│ ┌─────────────────────┐ │
│ │ BK001           📦  │ │
│ │ Table Potato        │ │
│ │ 📍 Shree Ganesh     │ │
│ │ [150][51][₹144k]    │ │
│ │ Bags Days Rent      │ │
│ │ [Extend][Withdraw]  │ │
│ │ [Sell]              │ │
│ └─────────────────────┘ │
│ ┌─────────────────────┐ │
│ │ BK002           📦  │ │
│ │ Seed Potato         │ │
│ │ [80][35][₹67k]      │ │
│ │ [Extend][Withdraw]  │ │
│ │ [Sell]              │ │
│ └─────────────────────┘ │
│ [+ Book New Storage]    │
├─────────────────────────┤
│ [🏠][📍][📦][📈]        │
└─────────────────────────┘
```

### 6. SellStock (`/sell`)
```
┌─────────────────────────┐
│ Sell Your Stock     [हिं]│
├─────────────────────────┤
│ [+ Post New Lot]        │
├─────────────────────────┤
│ Active Listings         │
│ ┌─────────────────────┐ │
│ │ Table Potato        │ │
│ │ 150 quintals        │ │
│ │ Expected: ₹1800/qt  │ │
│ │ ┌─────────────────┐ │ │
│ │ │📈 2 Buyer Offers│ │ │
│ │ └─────────────────┘ │ │
│ │ ┌─────────────────┐ │ │
│ │ │👤 Kirana Traders│ │ │
│ │ │150qt @ ₹1750/qt │ │ │
│ │ │Total: ₹262k     │ │ │
│ │ └─────────────────┘ │ │
│ │ ┌─────────────────┐ │ │
│ │ │👤 Vegetable Mkt │ │ │
│ │ │100qt @ ₹1820/qt │ │ │
│ │ │Total: ₹182k     │ │ │
│ │ └─────────────────┘ │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ [🏠][📍][📦][📈]        │
└─────────────────────────┘
```

### 7. OwnerDashboard (`/owner`)
```
┌─────────────────────────┐
│ Owner Dashboard     [हिं]│
├─────────────────────────┤
│ 📍 Shree Ganesh Storage │
│    Kannauj              │
├─────────────────────────┤
│ [5000][3200][64%][₹7.7L]│
│ Total Occupied % Revenue│
├─────────────────────────┤
│ Overall Occupancy       │
│ [████████░░] 64%        │
├─────────────────────────┤
│ Chambers (8)    Legend  │
│ [🟦<50][🟢50-70]        │
│ [🟡70-90][🔴>90]        │
│ ┌─────────────────────┐ │
│ │[🟢1][🔴2][🟡3][🟢4]│ │
│ │ 64% 100% 72% 61%   │ │
│ │[🟡5][🟢6][🟡7][🟦8]│ │
│ │ 80%  51% 68% 16%   │ │
│ └─────────────────────┘ │
├─────────────────────────┤
│ Recent Activity         │
│ Ram Prasad booked 150   │
│ Mohan Kumar extended 80 │
│ Shyam Singh withdrew 50 │
└─────────────────────────┘
```

## Modal Examples

### OTP Modal
```
┌─────────────────────┐
│ Enter OTP      [×]  │
├─────────────────────┤
│ Sent to 9876543210  │
│                     │
│   [1][2][3][4][5][6]│
│                     │
│ [← Back] [Verify →] │
└─────────────────────┘
```

### Extend Storage Modal
```
┌─────────────────────┐
│ Extend Storage [×]  │
├─────────────────────┤
│ BK001 - 150 bags    │
│ 51 days stored      │
│                     │
│ Additional Months   │
│ [3 months ▼]        │
│                     │
│ Additional Cost     │
│ ₹36,000            │
│                     │
│ [Cancel] [Confirm]  │
└─────────────────────┘
```

### Chamber Detail Modal
```
┌─────────────────────┐
│ Chamber 2      [×]  │
├─────────────────────┤
│ Capacity: 625 qt    │
│ Occupied: 625 qt    │
│ Occupancy: 100%     │
│ Temperature: -2°C   │
│                     │
│ [████████████] 100% │
│                     │
│ Farmers (3)         │
│ Ram Prasad    200qt │
│ Shyam Singh   150qt │
│ Mohan Kumar    50qt │
│                     │
│ [Close]             │
└─────────────────────┘
```

## Color Examples

### Status Badges
```
📦 In Storage     [Green bg]
⏳ Pending        [Amber bg]
✓ Completed       [Green bg]
✗ Rejected        [Red bg]
```

### Chamber Heatmap
```
🟦 Blue    < 50%  occupancy
🟢 Green   50-70% occupancy
🟡 Amber   70-90% occupancy
🔴 Red     > 90%  occupancy
```

### Button States
```
[Primary Button]    - Green (#10B981)
[Secondary Button]  - White outline
[Accent Button]     - Amber (#F59E0B)
```

## Typography Examples

### English
```
Heading 1 (Inter Bold 24px)
Heading 2 (Inter Bold 20px)
Body Text (Inter Regular 16px)
Small Text (Inter Regular 14px)
```

### Hindi
```
शीर्षक 1 (Noto Sans Devanagari Bold 24px)
शीर्षक 2 (Noto Sans Devanagari Bold 20px)
मुख्य पाठ (Noto Sans Devanagari Regular 16px)
छोटा पाठ (Noto Sans Devanagari Regular 14px)
```

## Bottom Navigation
```
┌─────────────────────────────────┐
│ [🏠]    [📍]    [📦]    [📈]    │
│ Dash   Find   Stock   Sell      │
└─────────────────────────────────┘
```

## Loading States
```
┌─────────────────────┐
│ ███░░░░░░░░        │  (Skeleton line)
│ ████████░░░        │  (Skeleton line)
│ ██████░░░░░        │  (Skeleton line)
│ ████████████       │  (Skeleton button)
└─────────────────────┘
```

---

**Note**: These are ASCII representations. Actual app uses:
- Lucide React icons
- Tailwind gradients
- Box shadows
- Smooth animations
- Rounded corners
- Proper spacing

Visit the app at `localhost:5173` to see the real design! 🎨

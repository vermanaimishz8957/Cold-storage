# 📚 Documentation Index

Complete guide to the UP Cold Storage Farmer App.

## Quick Links

### 🚀 Getting Started
- [README.md](README.md) - Overview and quick start guide
- [start.bat](start.bat) - One-click launcher (Windows)
- [verify.bat](verify.bat) - Project verification script

### 👨‍💻 Development
- [DEVELOPMENT.md](DEVELOPMENT.md) - Complete development guide
  - Project structure
  - Key features breakdown
  - Color system
  - Translations
  - Mock data
  - Styling classes
  - Responsive design
  - Development tips

### 🧪 Testing
- [TESTING.md](TESTING.md) - Testing quick reference
  - Login credentials
  - User personas
  - Test scenarios (all 7 pages)
  - UI components checklist
  - Responsive testing
  - Performance checks

### 🎨 Design
- [SCREENSHOTS.md](SCREENSHOTS.md) - Visual layout reference
  - ASCII wireframes for all pages
  - Modal examples
  - Color examples
  - Typography samples
  - Bottom navigation
  - Loading states

### 🔌 Backend Integration
- [API_REFERENCE.md](API_REFERENCE.md) - API endpoints specification
  - Authentication endpoints
  - Cold storage search
  - Booking management
  - Marketplace (sell stock)
  - Owner dashboard
  - Notifications
  - Error handling
  - React Query integration

### 📊 Project Summary
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Complete overview
  - What's been built (7 pages)
  - Design system details
  - Features list
  - Tech stack
  - Project structure
  - Mock data
  - Usage instructions
  - Production checklist

## File Structure

```
Biharilal/
├── 📄 Documentation
│   ├── README.md              - Main readme
│   ├── DEVELOPMENT.md         - Dev guide
│   ├── TESTING.md             - Test guide
│   ├── SCREENSHOTS.md         - Visual reference
│   ├── API_REFERENCE.md       - API spec
│   ├── PROJECT_SUMMARY.md     - Overview
│   └── DOCS_INDEX.md          - This file
│
├── 🚀 Quick Start
│   ├── start.bat              - Windows launcher
│   └── verify.bat             - File checker
│
├── ⚙️ Configuration
│   ├── package.json           - Dependencies
│   ├── vite.config.js         - Vite + PWA
│   ├── tailwind.config.js     - Custom theme
│   ├── postcss.config.js      - PostCSS
│   ├── .gitignore             - Git ignore
│   └── index.html             - HTML entry
│
├── 📱 Source Code
│   └── src/
│       ├── main.jsx           - React entry
│       ├── App.jsx            - Router config
│       ├── index.css          - Global styles
│       ├── i18n.js            - Translations
│       ├── mockData.js        - Mock API data
│       │
│       ├── components/
│       │   └── Common.jsx     - Shared components
│       │
│       └── pages/
│           ├── FarmerLogin.jsx
│           ├── Dashboard.jsx
│           ├── ColdStorageMap.jsx
│           ├── BookingFlow.jsx
│           ├── MyStock.jsx
│           ├── SellStock.jsx
│           ├── OwnerDashboard.jsx
│           └── StyleGuide.jsx
│
└── 🌐 Public Assets
    └── public/
        └── manifest.json      - PWA manifest
```

## Documentation by Use Case

### 🎯 I want to...

#### Run the app
1. Read [README.md](README.md) - Quick start
2. Run `start.bat` or `npm install && npm run dev`
3. Open `http://localhost:5173`

#### Understand the codebase
1. Read [DEVELOPMENT.md](DEVELOPMENT.md) - Full structure
2. Check [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Overview
3. View `/styleguide` route - Component library

#### Test all features
1. Read [TESTING.md](TESTING.md) - Test scenarios
2. Use mock credentials (any 10/12 digits)
3. Follow test flow for each page

#### See what it looks like
1. Read [SCREENSHOTS.md](SCREENSHOTS.md) - ASCII wireframes
2. Run app and visit each route
3. Toggle Hindi/English to see translations

#### Integrate with backend
1. Read [API_REFERENCE.md](API_REFERENCE.md) - All endpoints
2. Replace mock data in `src/mockData.js`
3. Update queries in pages with React Query

#### Deploy to production
1. Read [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Production checklist
2. Build: `npm run build`
3. Preview: `npm run preview`
4. Deploy to Vercel/Netlify

#### Customize design
1. Edit [tailwind.config.js](tailwind.config.js) - Colors/fonts
2. Modify [src/index.css](src/index.css) - Custom classes
3. Update [src/i18n.js](src/i18n.js) - Translations

#### Add new features
1. Create new page in `src/pages/`
2. Add route in [src/App.jsx](src/App.jsx)
3. Add translations in [src/i18n.js](src/i18n.js)
4. Update [DEVELOPMENT.md](DEVELOPMENT.md) docs

## Page Documentation

### FarmerLogin.jsx
- **Route**: `/login`
- **Features**: OTP/Aadhaar auth, language toggle
- **Components**: Tabs, input fields, gradient background
- **State**: login step, credentials, OTP
- **Navigation**: → Dashboard on success

### Dashboard.jsx
- **Route**: `/dashboard`
- **Features**: Stats cards, quick actions, bookings preview
- **Components**: KPI cards, action buttons, bottom nav
- **Data**: Uses `mockFarmer`, `mockBookings`
- **Navigation**: → Map, Stock, Sell pages

### ColdStorageMap.jsx
- **Route**: `/map`
- **Features**: Search, filters, map view, storage list
- **Components**: Search bar, filter tabs, storage cards
- **Data**: Uses `mockColdStorages`
- **Navigation**: → Booking flow

### BookingFlow.jsx
- **Route**: `/booking?storageId=CS001`
- **Features**: 3-step wizard, form validation, confirmation
- **Components**: Step indicator, forms, summary
- **State**: Current step, form data
- **Navigation**: → Dashboard on complete

### MyStock.jsx
- **Route**: `/stock`
- **Features**: Stock list, extend/withdraw/sell actions
- **Components**: Lot cards, action modals
- **Data**: Uses `mockBookings`
- **Navigation**: → Sell page, Map page

### SellStock.jsx
- **Route**: `/sell`
- **Features**: Post listings, view offers, accept/reject
- **Components**: Listing cards, offer modals
- **Data**: Uses `mockListings`
- **Navigation**: Standalone marketplace

### OwnerDashboard.jsx
- **Route**: `/owner`
- **Features**: KPIs, chamber heatmap, activity log
- **Components**: Stat cards, chamber grid, modal
- **Data**: Uses `mockChambers`, `mockColdStorages`
- **Navigation**: Standalone owner panel

### StyleGuide.jsx
- **Route**: `/styleguide`
- **Features**: Design system showcase
- **Components**: All UI components
- **Purpose**: Development reference

## Key Concepts

### Translations (i18n)
- File: [src/i18n.js](src/i18n.js)
- Languages: Hindi (default), English
- Usage: `const { t } = useTranslation(); t('key')`
- Toggle: Button in header

### Mock Data
- File: [src/mockData.js](src/mockData.js)
- Exports: Farmer, storages, bookings, listings, chambers
- Replace: With API calls using React Query

### Routing
- File: [src/App.jsx](src/App.jsx)
- Library: React Router DOM v6
- Navigation: `useNavigate()` hook
- Fallback: Redirects to `/login`

### Styling
- Framework: Tailwind CSS 3
- Custom: [src/index.css](src/index.css)
- Config: [tailwind.config.js](tailwind.config.js)
- Classes: `.btn-primary`, `.card`, `.input-field`, etc.

### Components
- File: [src/components/Common.jsx](src/components/Common.jsx)
- Exports: `Header`, `BottomNav`, `LoadingSkeleton`
- Usage: Import in pages

### State Management
- Local: `useState` for page state
- Forms: Controlled inputs
- Cache: React Query (configured in App.jsx)
- Future: Consider Redux/Zustand if needed

## Icons Reference

Using **Lucide React** library:

```jsx
import { 
  Package,       // Stock/bags
  MapPin,        // Location
  TrendingUp,    // Sell/growth
  Calendar,      // Dates
  User,          // Profile
  Phone,         // Contact
  Check,         // Success
  X,             // Close/reject
  ChevronLeft,   // Back
  ChevronRight,  // Forward
  Eye,           // View
  Thermometer,   // Temperature
  // ...and more
} from 'lucide-react';
```

## Color Reference

```css
/* Primary - Emerald Green */
bg-primary      /* #10B981 */
text-primary    /* #10B981 */

/* Accent - Amber */
bg-accent       /* #F59E0B */
text-accent     /* #F59E0B */

/* Occupancy Colors */
bg-blue-500     /* < 50% */
bg-primary      /* 50-70% */
bg-amber-500    /* 70-90% */
bg-red-500      /* > 90% */

/* Status Colors */
bg-primary-50   /* In storage */
bg-amber-50     /* Pending */
bg-green-50     /* Completed */
bg-red-50       /* Rejected */
```

## Translation Keys

Common keys in [src/i18n.js](src/i18n.js):

```javascript
t('welcome')              // Welcome / स्वागत है
t('my_bookings')          // My Bookings / मेरी बुकिंग
t('find_storage')         // Find Cold Storage / कोल्ड स्टोरेज खोजें
t('book_now')             // Book Now / अभी बुक करें
t('total_bags')           // Total Bags / कुल बोरियां
t('status_stored')        // In Storage 📦 / स्टोरेज में 📦
```

## Troubleshooting

### App won't start
1. Check Node.js installed: `node --version` (need 16+)
2. Install dependencies: `npm install`
3. Clear cache: `rm -rf node_modules package-lock.json && npm install`

### Styles not working
1. Check Tailwind config: [tailwind.config.js](tailwind.config.js)
2. Verify PostCSS: [postcss.config.js](postcss.config.js)
3. Import CSS: Check [src/main.jsx](src/main.jsx) imports `index.css`

### Routes not working
1. Check Router setup: [src/App.jsx](src/App.jsx)
2. Verify page imports
3. Check browser console for errors

### Translations not showing
1. Check i18n init: [src/i18n.js](src/i18n.js)
2. Verify import in App: Should import './i18n'
3. Use hook: `const { t } = useTranslation()`

## Next Steps

1. ✅ Review all documentation
2. ✅ Run app and test features
3. ✅ Plan backend API
4. ✅ Customize design if needed
5. ✅ Add real data integration
6. ✅ Deploy to production

---

**Have questions?** Check the specific doc file for detailed info!

**Ready to code?** Start with [DEVELOPMENT.md](DEVELOPMENT.md)!

**Need API?** See [API_REFERENCE.md](API_REFERENCE.md)!

🚀 Happy building!

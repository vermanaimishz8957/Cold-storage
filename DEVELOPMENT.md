# Development Guide

## Quick Start

### Windows
```bash
start.bat
```

### Manual Start
```bash
npm install
npm run dev
```

## Project Structure

```
Biharilal/
├── public/
│   └── manifest.json          # PWA manifest
├── src/
│   ├── components/
│   │   └── Common.jsx         # Shared components (Header, BottomNav, Skeleton)
│   ├── pages/
│   │   ├── FarmerLogin.jsx    # OTP/Aadhaar login with Hindi toggle
│   │   ├── Dashboard.jsx      # Main farmer dashboard
│   │   ├── ColdStorageMap.jsx # Find storage with filters
│   │   ├── BookingFlow.jsx    # 3-step booking process
│   │   ├── MyStock.jsx        # Stock management
│   │   ├── SellStock.jsx      # Sell listings & offers
│   │   └── OwnerDashboard.jsx # Chamber heatmap & KPIs
│   ├── App.jsx                # Router configuration
│   ├── main.jsx               # Entry point
│   ├── index.css              # Tailwind + custom styles
│   ├── i18n.js                # Hindi/English translations
│   └── mockData.js            # Mock API data
├── index.html
├── vite.config.js             # Vite + PWA config
├── tailwind.config.js         # Custom theme
└── package.json

## Key Features

### 1. FarmerLogin (`/login`)
- Mobile or Aadhaar input
- OTP verification (mock)
- Language toggle (Hindi ⇄ English)
- Gradient emerald background

### 2. Dashboard (`/dashboard`)
- Welcome message with farmer name
- Stats cards (bags, bookings, rent)
- Quick action buttons
- Recent bookings preview
- Bottom navigation

### 3. ColdStorageMap (`/map`)
- Search bar
- Filter tabs (All, Available, Nearby)
- Map placeholder with markers
- Storage list with:
  - Name, location, rating
  - Capacity, availability, rate
  - Facilities
  - Book/Navigate buttons

### 4. BookingFlow (`/booking`)
**Step 1: Select Storage**
- Radio selection of cold storage
- Shows rate and location

**Step 2: Bags & Date**
- Commodity type dropdown
- Number of bags
- Duration selector (1-6 months)
- Start date picker

**Step 3: Payment**
- Cost summary
- Payment method selection
- Confirmation screen

### 5. MyStock (`/stock`)
- Summary stats
- Lot cards with:
  - Commodity, location
  - Bags, days, rent
  - Status badge
- Actions: Extend, Withdraw, Sell
- Action modals for each operation

### 6. SellStock (`/sell`)
- Post new lot button + modal
- Active listings
- Buyer offers with:
  - Buyer name
  - Quantity & price
  - Accept/Reject/Counter actions
- Offer detail modal

### 7. OwnerDashboard (`/owner`)
- Storage info header
- 4 KPI cards (capacity, occupied, occupancy%, revenue)
- Overall occupancy progress bar
- Chamber heatmap (8 chambers):
  - Color-coded by occupancy
  - Temperature display
  - Click to view details
- Recent activity log
- Chamber detail modal

## Color System

```javascript
primary: #10B981 (Emerald Green)
accent: #F59E0B (Amber)

Occupancy Colors:
< 50%:  Blue (#3B82F6)
50-70%: Green (#10B981)
70-90%: Amber (#F59E0B)
> 90%:  Red (#EF4444)
```

## Translations

Toggle language using header button. All text uses `t()` function from i18next.

Example:
```jsx
{t('my_bookings')} // "My Bookings" or "मेरी बुकिंग"
```

## Mock Data

### Farmer
- ID: FP001
- Name: Ram Prasad / राम प्रसाद
- Village: Kannauj / कन्नौज

### Cold Storages
1. Shree Ganesh Storage Kannauj - ₹240/qt
2. Agra Modern Cold Storage - ₹280/qt
3. Mathura Farmers Storage - ₹220/qt

### Bookings
- 2 active bookings
- 230 total bags
- ₹211k total rent

## Styling Classes

Custom utility classes defined in `index.css`:

```css
.btn-primary      /* Green button */
.btn-secondary    /* White outline button */
.btn-accent       /* Amber button */
.card             /* White card with shadow */
.input-field      /* Form input */
.skeleton         /* Loading placeholder */
```

## Responsive Design

- Mobile-first (320px+)
- Max width container: 2xl (672px) for phone layouts
- Large screens: Grid layouts for owner dashboard
- Touch-optimized: 48px minimum tap targets

## Development Tips

1. **Hot Reload**: Vite provides instant HMR
2. **Language Testing**: Use header toggle to switch languages
3. **Route Navigation**: Use React Router's `useNavigate()`
4. **Icons**: Import from `lucide-react`
5. **Mock Auth**: Any 10-digit mobile or 12-digit Aadhaar works

## Next Steps (Production)

- [ ] Replace mock data with real API
- [ ] Implement actual authentication
- [ ] Add Google Maps integration
- [ ] Set up payment gateway
- [ ] Create service worker for offline
- [ ] Add push notifications
- [ ] Implement actual i18n content loading
- [ ] Add analytics
- [ ] Create iOS/Android icons
- [ ] Deploy to hosting

## Browser Support

- Chrome 90+
- Safari 14+
- Firefox 88+
- Edge 90+

## Performance

- Code splitting per route
- Lazy loading for images
- React Query caching
- Tailwind purge in production
- Vite optimizations

---

Happy coding! 🚀

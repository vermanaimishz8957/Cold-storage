# 🧪 Testing Quick Reference

## Login Credentials (Mock)
- **Mobile**: Any 10 digits (e.g., `9876543210`)
- **Aadhaar**: Any 12 digits (e.g., `123456789012`)
- **OTP**: Any 6 digits (e.g., `123456`)

## User Personas

### Farmer (Default)
- Name: Ram Prasad (राम प्रसाद)
- ID: FP001
- Village: Kannauj (कन्नौज)
- Active Bookings: 2
- Total Bags: 230

## Test Scenarios

### ✅ 1. Login Flow
1. Open `/login`
2. Select Mobile/Aadhaar tab
3. Enter credentials
4. Click "Send OTP"
5. Enter any 6-digit OTP
6. Click "Verify & Login"
7. Should redirect to `/dashboard`

### ✅ 2. Language Toggle
1. Click language button (हिं/En) in header
2. All text should change language
3. Toggle back to verify

### ✅ 3. Find & Book Storage
1. From Dashboard → "Find Cold Storage"
2. Filter by "Available" or "Nearby"
3. Click "Book Storage" on any card
4. **Step 1**: Select storage (radio button)
5. **Step 2**: Fill commodity, bags, duration, date
6. **Step 3**: Choose payment method
7. See confirmation screen

### ✅ 4. Manage Stock
1. Navigate to "My Stock" (bottom nav)
2. View active lots
3. Click "Extend" → Select months
4. Click "Withdraw" → Choose date & quantity
5. Click "Sell" → Set price

### ✅ 5. Sell Stock
1. Navigate to "Sell" (bottom nav)
2. Click "Post New Lot"
3. Fill form and submit
4. View active listings
5. Click on buyer offer
6. Accept/Reject/Counter offer

### ✅ 6. Owner Dashboard
1. Navigate to `/owner` directly
2. View KPI cards
3. See chamber heatmap
4. Click any chamber box
5. View chamber details modal

## Page Routes

| Route | Page | Features |
|-------|------|----------|
| `/login` | Login | OTP/Aadhaar auth |
| `/dashboard` | Dashboard | Stats, bookings, actions |
| `/map` | Find Storage | Search, filter, map |
| `/booking` | Book Flow | 3-step wizard |
| `/stock` | My Stock | Manage lots |
| `/sell` | Sell Stock | Listings, offers |
| `/owner` | Owner Panel | Heatmap, KPIs |

## Mock Data Highlights

### Cold Storages
1. **Shree Ganesh** - Kannauj - ₹240/qt - 1800/5000 qt available
2. **Agra Modern** - Agra - ₹280/qt - 1500/8000 qt available
3. **Mathura Farmers** - Mathura - ₹220/qt - 1400/3500 qt available

### Active Bookings
1. **BK001** - 150 bags Table Potato - 51 days - ₹144k
2. **BK002** - 80 bags Seed Potato - 35 days - ₹67k

### Commodities
- Table Potato (टेबल आलू)
- Seed Potato (बीज आलू)
- Onion (प्याज)
- Garlic (लहसुन)

## UI Components to Test

### Buttons
- ✅ Primary (green) - Main actions
- ✅ Secondary (white outline) - Cancel/back
- ✅ Accent (amber) - Sell actions
- ✅ All should have active scale effect

### Cards
- ✅ Stats cards (Dashboard)
- ✅ Storage cards (Map)
- ✅ Lot cards (Stock)
- ✅ Offer cards (Sell)
- ✅ Chamber cards (Owner)

### Modals
- ✅ OTP input (Login)
- ✅ Post lot (Sell)
- ✅ Offer details (Sell)
- ✅ Extend/Withdraw/Sell (Stock)
- ✅ Chamber details (Owner)

### Navigation
- ✅ Bottom nav (4 tabs)
- ✅ Header with back button
- ✅ Language toggle
- ✅ All routes accessible

## Responsive Testing

### Mobile (375px)
- All buttons touchable (48px min)
- Text readable (16px base)
- Cards stack vertically
- Bottom nav visible

### Tablet (768px)
- Owner dashboard uses grid layout
- More chambers visible
- Cards in 2-column grid

## Color Verification

### Primary (Emerald)
- Login background gradient ✅
- Active nav items ✅
- CTA buttons ✅
- Chamber occupancy (50-70%) ✅

### Accent (Amber)
- Sell buttons ✅
- Price badges ✅
- Ratings ✅

### Status Colors
- Blue: < 50% occupancy
- Green: 50-70%
- Amber: 70-90%
- Red: > 90%

## Performance Checks

- [ ] Page loads < 1s
- [ ] Smooth transitions
- [ ] No layout shift
- [ ] Icons load instantly (Lucide)
- [ ] Language switch instant

## Known Limitations (Mock)

⚠️ **No Real Data**: All API calls are mocked
⚠️ **No Persistence**: Refresh loses state
⚠️ **No Auth**: Any credentials work
⚠️ **No Maps**: Placeholder map view
⚠️ **No Payments**: Mock payment flow

## Next: Install & Run

```bash
npm install
npm run dev
```

Then open: `http://localhost:5173`

---

**Pro Tip**: Start at `/login`, complete full booking flow, then test all features systematically! 🎯

# UP Cold Storage Farmer App 🌾

A complete mobile-first React application for cold storage management in Uttar Pradesh with Hindi/English support.

## Features ✨

- **Farmer Login** - OTP/Aadhaar authentication with Hindi toggle
- **Dashboard** - View bookings, stock overview, and quick actions
- **Cold Storage Map** - Find available storage with location-based search
- **Booking Flow** - 3-step booking process (Storage → Details → Payment)
- **My Stock** - Manage stored crops with extend/withdraw/sell actions
- **Sell Stock** - Post listings and receive buyer offers
- **Owner Dashboard** - Occupancy KPIs and chamber heatmap visualization

## Tech Stack 🚀

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling with custom emerald/amber theme
- **React Router** - Navigation
- **React Query** - Data fetching
- **i18next** - Hindi/English translations
- **Lucide React** - Icons
- **PWA Ready** - Offline-first with service workers

## Design System 🎨

- **Colors**: Emerald Green (#10B981), Amber (#F59E0B)
- **Typography**: Inter + Noto Sans Devanagari
- **Mobile-First**: Big buttons (min 48px), optimized touch targets
- **Loading States**: Skeleton screens everywhere

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Mock Data

The app includes realistic mock data:
- **Farmer**: Ram Prasad (FP001) from Kannauj
- **Cold Storages**: Shree Ganesh Storage (Kannauj), Agra Modern, Mathura Farmers
- **Commodities**: Table Potato, Seed Potato, Onion, Garlic
- **Active Bookings**: 2 lots with 230 total bags

## Routes

- `/login` - Farmer login (OTP/Aadhaar)
- `/dashboard` - Main dashboard
- `/map` - Find cold storage
- `/booking` - Book storage (3 steps)
- `/stock` - My stock management
- `/sell` - Sell stock & manage offers
- `/owner` - Owner dashboard with chamber heatmap

## Language Support

Toggle between Hindi (default) and English using the language switcher in the header.

## PWA Features

- Installable on mobile devices
- Offline-first architecture
- App manifest configured
- Service worker ready

## License

MIT

---

Built for farmers of Uttar Pradesh 🇮🇳

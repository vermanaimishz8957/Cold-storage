# API Endpoints Reference

This document outlines the API endpoints needed to replace mock data with a real backend.

## Authentication

### POST /api/auth/send-otp
Send OTP to farmer's mobile or Aadhaar-linked number.

**Request:**
```json
{
  "type": "mobile" | "aadhaar",
  "value": "9876543210" | "123456789012"
}
```

**Response:**
```json
{
  "success": true,
  "message": "OTP sent successfully",
  "expires_in": 300
}
```

### POST /api/auth/verify-otp
Verify OTP and authenticate farmer.

**Request:**
```json
{
  "type": "mobile" | "aadhaar",
  "value": "9876543210",
  "otp": "123456"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "farmer": {
    "id": "FP001",
    "name": "Ram Prasad",
    "nameHi": "राम प्रसाद",
    "mobile": "9876543210",
    "village": "Kannauj",
    "villageHi": "कन्नौज"
  }
}
```

## Farmer Profile

### GET /api/farmer/profile
Get authenticated farmer's profile.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "id": "FP001",
  "name": "Ram Prasad",
  "nameHi": "राम प्रसाद",
  "mobile": "9876543210",
  "aadhaar": "1234-5678-9012",
  "village": "Kannauj",
  "villageHi": "कन्नौज",
  "district": "Kannauj"
}
```

## Cold Storage

### GET /api/cold-storage/search
Search for cold storage facilities.

**Query Parameters:**
- `lat` (optional): Latitude for location-based search
- `lng` (optional): Longitude
- `radius` (optional): Search radius in km (default: 50)
- `filter`: "all" | "available" | "nearby"
- `search` (optional): Search query

**Response:**
```json
{
  "storages": [
    {
      "id": "CS001",
      "name": "Shree Ganesh Storage Kannauj",
      "nameHi": "श्री गणेश स्टोरेज कन्नौज",
      "location": "Kannauj",
      "locationHi": "कन्नौज",
      "lat": 27.0514,
      "lng": 79.9144,
      "capacity": 5000,
      "occupied": 3200,
      "available": 1800,
      "ratePerQuintal": 240,
      "rating": 4.5,
      "chambers": 8,
      "facilities": ["Temperature Control", "Humidity Control", "24/7 Security"],
      "facilitiesHi": ["तापमान नियंत्रण", "आर्द्रता नियंत्रण", "24/7 सुरक्षा"]
    }
  ]
}
```

### GET /api/cold-storage/:id
Get details of specific storage.

**Response:**
```json
{
  "id": "CS001",
  "name": "Shree Ganesh Storage Kannauj",
  "nameHi": "श्री गणेश स्टोरेज कन्नौज",
  "location": "Kannauj",
  "lat": 27.0514,
  "lng": 79.9144,
  "capacity": 5000,
  "occupied": 3200,
  "available": 1800,
  "ratePerQuintal": 240,
  "rating": 4.5,
  "chambers": 8,
  "facilities": [...],
  "contact": {
    "name": "Ramesh Kumar",
    "mobile": "9876543210",
    "email": "shreeganesh@example.com"
  }
}
```

## Bookings

### POST /api/bookings/create
Create new booking.

**Request:**
```json
{
  "storageId": "CS001",
  "commodity": "table_potato",
  "bags": 150,
  "duration": 3,
  "startDate": "2026-01-15",
  "paymentMethod": "upi"
}
```

**Response:**
```json
{
  "success": true,
  "booking": {
    "id": "BK003",
    "farmerId": "FP001",
    "storageId": "CS001",
    "commodity": "Table Potato",
    "bags": 150,
    "duration": 3,
    "startDate": "2026-01-15",
    "totalCost": 108000,
    "status": "confirmed",
    "paymentStatus": "paid"
  }
}
```

### GET /api/bookings/my-bookings
Get farmer's bookings.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "bookings": [
    {
      "id": "BK001",
      "storageId": "CS001",
      "storageName": "Shree Ganesh Storage Kannauj",
      "storageNameHi": "श्री गणेश स्टोरेज कन्नौज",
      "commodity": "Table Potato",
      "commodityHi": "टेबल आलू",
      "bags": 150,
      "startDate": "2025-11-15",
      "duration": 4,
      "ratePerQuintal": 240,
      "totalCost": 144000,
      "status": "active",
      "daysStored": 51
    }
  ]
}
```

### GET /api/bookings/:id
Get specific booking details.

**Response:**
```json
{
  "id": "BK001",
  "farmerId": "FP001",
  "storageId": "CS001",
  "storageName": "Shree Ganesh Storage Kannauj",
  "commodity": "Table Potato",
  "bags": 150,
  "startDate": "2025-11-15",
  "endDate": "2026-03-15",
  "duration": 4,
  "ratePerQuintal": 240,
  "totalCost": 144000,
  "status": "active",
  "daysStored": 51,
  "chamberId": 2
}
```

### PUT /api/bookings/:id/extend
Extend booking duration.

**Request:**
```json
{
  "additionalMonths": 2
}
```

**Response:**
```json
{
  "success": true,
  "booking": {
    "id": "BK001",
    "newEndDate": "2026-05-15",
    "additionalCost": 72000,
    "paymentStatus": "pending"
  }
}
```

### POST /api/bookings/:id/withdraw
Request stock withdrawal.

**Request:**
```json
{
  "withdrawalDate": "2026-01-20",
  "bags": 150
}
```

**Response:**
```json
{
  "success": true,
  "withdrawalRequest": {
    "id": "WR001",
    "bookingId": "BK001",
    "withdrawalDate": "2026-01-20",
    "bags": 150,
    "status": "pending_approval"
  }
}
```

## Marketplace

### POST /api/marketplace/listings
Create new listing to sell stock.

**Request:**
```json
{
  "bookingId": "BK001",
  "commodity": "table_potato",
  "quantity": 150,
  "expectedPrice": 1800,
  "description": "Premium quality table potato"
}
```

**Response:**
```json
{
  "success": true,
  "listing": {
    "id": "LT001",
    "farmerId": "FP001",
    "bookingId": "BK001",
    "commodity": "Table Potato",
    "quantity": 150,
    "expectedPrice": 1800,
    "status": "active",
    "createdAt": "2026-01-05T10:30:00Z"
  }
}
```

### GET /api/marketplace/my-listings
Get farmer's active listings.

**Response:**
```json
{
  "listings": [
    {
      "id": "LT001",
      "commodity": "Table Potato",
      "commodityHi": "टेबल आलू",
      "quantity": 150,
      "expectedPrice": 1800,
      "status": "active",
      "offerCount": 2,
      "createdAt": "2026-01-05T10:30:00Z"
    }
  ]
}
```

### GET /api/marketplace/listings/:id/offers
Get offers for a listing.

**Response:**
```json
{
  "offers": [
    {
      "id": "OF001",
      "buyerId": "BY001",
      "buyerName": "Kirana Traders Pvt Ltd",
      "buyerNameHi": "किराना ट्रेडर्स प्रा लि",
      "quantity": 150,
      "pricePerQuintal": 1750,
      "totalAmount": 262500,
      "status": "pending",
      "createdAt": "2026-01-05T12:00:00Z"
    }
  ]
}
```

### PUT /api/marketplace/offers/:id/accept
Accept buyer offer.

**Response:**
```json
{
  "success": true,
  "deal": {
    "id": "DL001",
    "listingId": "LT001",
    "offerId": "OF001",
    "status": "confirmed",
    "deliveryDate": "2026-01-15",
    "amount": 262500
  }
}
```

### PUT /api/marketplace/offers/:id/reject
Reject buyer offer.

**Response:**
```json
{
  "success": true,
  "message": "Offer rejected"
}
```

### POST /api/marketplace/offers/:id/counter
Counter buyer offer with new price.

**Request:**
```json
{
  "counterPrice": 1800
}
```

**Response:**
```json
{
  "success": true,
  "counterOffer": {
    "id": "CO001",
    "originalOfferId": "OF001",
    "counterPrice": 1800,
    "status": "pending_buyer_response"
  }
}
```

## Owner Dashboard

### GET /api/owner/dashboard
Get owner dashboard data (requires owner role).

**Response:**
```json
{
  "storage": {
    "id": "CS001",
    "name": "Shree Ganesh Storage Kannauj",
    "totalCapacity": 5000,
    "occupied": 3200,
    "occupancyRate": 64,
    "monthlyRevenue": 768000
  },
  "chambers": [
    {
      "id": 1,
      "capacity": 625,
      "occupied": 400,
      "occupancy": 64,
      "temperature": -2,
      "farmerCount": 3
    }
  ]
}
```

### GET /api/owner/chambers/:id
Get chamber details.

**Response:**
```json
{
  "id": 1,
  "capacity": 625,
  "occupied": 400,
  "occupancy": 64,
  "temperature": -2,
  "humidity": 85,
  "farmers": [
    {
      "id": "FP001",
      "name": "Ram Prasad",
      "bookingId": "BK001",
      "commodity": "Table Potato",
      "bags": 200,
      "contact": "9876543210"
    }
  ]
}
```

### GET /api/owner/activity
Get recent storage activity.

**Response:**
```json
{
  "activities": [
    {
      "id": "AC001",
      "type": "booking",
      "farmerId": "FP001",
      "farmerName": "Ram Prasad",
      "action": "booked",
      "bags": 150,
      "chamberId": 2,
      "timestamp": "2026-01-05T10:00:00Z"
    },
    {
      "id": "AC002",
      "type": "extension",
      "farmerId": "FP002",
      "farmerName": "Mohan Kumar",
      "action": "extended",
      "bags": 80,
      "chamberId": 5,
      "timestamp": "2026-01-04T15:30:00Z"
    }
  ]
}
```

## Notifications

### GET /api/notifications
Get user notifications.

**Response:**
```json
{
  "notifications": [
    {
      "id": "N001",
      "type": "offer_received",
      "title": "New Offer Received",
      "titleHi": "नया ऑफर प्राप्त",
      "message": "You received an offer of ₹1750/qt from Kirana Traders",
      "messageHi": "आपको किराना ट्रेडर्स से ₹1750/क्विंटल का ऑफर मिला",
      "read": false,
      "timestamp": "2026-01-05T12:00:00Z"
    }
  ]
}
```

### PUT /api/notifications/:id/read
Mark notification as read.

**Response:**
```json
{
  "success": true
}
```

## Common Response Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/expired token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Error Response Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": {
      "bags": "Must be a positive number"
    }
  }
}
```

## Implementation Notes

1. **Authentication**: Use JWT tokens with 7-day expiry
2. **Rate Limiting**: 100 requests per minute per user
3. **Pagination**: Use `?page=1&limit=20` for list endpoints
4. **Caching**: Cache cold storage data for 5 minutes
5. **Real-time**: Consider WebSockets for live occupancy updates
6. **File Upload**: Add endpoint for uploading crop photos
7. **Payment**: Integrate with UPI/payment gateway
8. **SMS**: Use Twilio/MSG91 for OTP delivery
9. **Maps**: Integrate Google Maps/MapMyIndia API
10. **Analytics**: Track user actions for insights

## Environment Variables

```env
API_BASE_URL=https://api.upcoldStorage.gov.in
JWT_SECRET=your_jwt_secret
SMS_API_KEY=your_sms_api_key
PAYMENT_GATEWAY_KEY=your_payment_key
GOOGLE_MAPS_API_KEY=your_maps_key
```

## React Query Integration

Replace mock data with API calls:

```jsx
import { useQuery, useMutation } from 'react-query';
import axios from 'axios';

// Get bookings
const { data, isLoading } = useQuery('bookings', () => 
  axios.get('/api/bookings/my-bookings')
);

// Create booking
const mutation = useMutation(bookingData => 
  axios.post('/api/bookings/create', bookingData)
);
```

---

**Ready for backend integration!** 🚀

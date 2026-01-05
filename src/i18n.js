import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Common
      "app_name": "UP Cold Storage",
      "loading": "Loading...",
      "save": "Save",
      "cancel": "Cancel",
      "confirm": "Confirm",
      "back": "Back",
      "next": "Next",
      "submit": "Submit",
      
      // Login
      "login_title": "Farmer Login",
      "enter_aadhaar": "Enter Aadhaar Number",
      "enter_mobile": "Enter Mobile Number",
      "send_otp": "Send OTP",
      "enter_otp": "Enter OTP",
      "verify_login": "Verify & Login",
      "switch_language": "हिंदी में बदलें",
      
      // Dashboard
      "welcome": "Welcome",
      "my_bookings": "My Bookings",
      "my_stock": "My Stock",
      "sell_stock": "Sell Stock",
      "find_storage": "Find Cold Storage",
      "book_now": "Book Storage",
      "total_bags": "Total Bags",
      "active_bookings": "Active",
      "monthly_rent": "Monthly Rent",
      
      // Cold Storage Map
      "map_title": "Find Cold Storage",
      "search_location": "Search location...",
      "filter_all": "All",
      "filter_available": "Available",
      "filter_nearby": "Nearby",
      "capacity": "Capacity",
      "rate_per_quintal": "₹/Quintal",
      "available_space": "Available",
      "view_details": "View Details",
      "book_storage": "Book Storage",
      
      // Booking Flow
      "booking_step1": "Select Storage",
      "booking_step2": "Bags & Date",
      "booking_step3": "Payment",
      "select_storage_facility": "Select Storage Facility",
      "number_of_bags": "Number of Bags",
      "storage_duration": "Storage Duration (months)",
      "start_date": "Start Date",
      "commodity_type": "Commodity Type",
      "table_potato": "Table Potato",
      "seed_potato": "Seed Potato",
      "onion": "Onion",
      "garlic": "Garlic",
      "total_cost": "Total Cost",
      "pay_now": "Pay Now",
      "booking_confirmed": "Booking Confirmed!",
      
      // My Stock
      "my_stock_title": "My Stock",
      "lot_id": "Lot ID",
      "storage_location": "Storage Location",
      "bags": "Bags",
      "days_stored": "Days Stored",
      "rent_paid": "Rent Paid",
      "extend_storage": "Extend",
      "withdraw_stock": "Withdraw",
      "sell_now": "Sell",
      "status_stored": "In Storage 📦",
      "status_pending": "Payment Pending ⏳",
      
      // Sell Stock
      "sell_stock_title": "Sell Your Stock",
      "post_new_lot": "Post New Lot",
      "active_listings": "Active Listings",
      "buyer_offers": "Buyer Offers",
      "quantity_quintals": "Quantity (Quintals)",
      "expected_price": "Expected Price (₹/qt)",
      "post_listing": "Post Listing",
      "offer_received": "Offer Received",
      "accept_offer": "Accept",
      "reject_offer": "Reject",
      "counter_offer": "Counter",
      
      // Owner Dashboard
      "owner_dashboard": "Owner Dashboard",
      "total_capacity": "Total Capacity",
      "occupied": "Occupied",
      "occupancy_rate": "Occupancy",
      "revenue_month": "Revenue (Month)",
      "chambers": "Chambers",
      "chamber": "Chamber",
      "view_chamber": "View",
      "farmer_name": "Farmer",
      "contact": "Contact",
    }
  },
  hi: {
    translation: {
      // Common
      "app_name": "उत्तर प्रदेश कोल्ड स्टोरेज",
      "loading": "लोड हो रहा है...",
      "save": "सहेजें",
      "cancel": "रद्द करें",
      "confirm": "पुष्टि करें",
      "back": "पीछे",
      "next": "आगे",
      "submit": "जमा करें",
      
      // Login
      "login_title": "किसान लॉगिन",
      "enter_aadhaar": "आधार नंबर दर्ज करें",
      "enter_mobile": "मोबाइल नंबर दर्ज करें",
      "send_otp": "OTP भेजें",
      "enter_otp": "OTP दर्ज करें",
      "verify_login": "सत्यापित करें और लॉगिन करें",
      "switch_language": "Switch to English",
      
      // Dashboard
      "welcome": "स्वागत है",
      "my_bookings": "मेरी बुकिंग",
      "my_stock": "मेरा स्टॉक",
      "sell_stock": "स्टॉक बेचें",
      "find_storage": "कोल्ड स्टोरेज खोजें",
      "book_now": "अभी बुक करें",
      "total_bags": "कुल बोरियां",
      "active_bookings": "सक्रिय",
      "monthly_rent": "मासिक किराया",
      
      // Cold Storage Map
      "map_title": "कोल्ड स्टोरेज खोजें",
      "search_location": "स्थान खोजें...",
      "filter_all": "सभी",
      "filter_available": "उपलब्ध",
      "filter_nearby": "पास में",
      "capacity": "क्षमता",
      "rate_per_quintal": "₹/क्विंटल",
      "available_space": "उपलब्ध",
      "view_details": "विवरण देखें",
      "book_storage": "बुक करें",
      
      // Booking Flow
      "booking_step1": "स्टोरेज चुनें",
      "booking_step2": "बोरियां और तारीख",
      "booking_step3": "भुगतान",
      "select_storage_facility": "स्टोरेज सुविधा चुनें",
      "number_of_bags": "बोरियों की संख्या",
      "storage_duration": "स्टोरेज अवधि (महीने)",
      "start_date": "आरंभ तिथि",
      "commodity_type": "फसल का प्रकार",
      "table_potato": "टेबल आलू",
      "seed_potato": "बीज आलू",
      "onion": "प्याज",
      "garlic": "लहसुन",
      "total_cost": "कुल लागत",
      "pay_now": "अभी भुगतान करें",
      "booking_confirmed": "बुकिंग पुष्ट हुई!",
      
      // My Stock
      "my_stock_title": "मेरा स्टॉक",
      "lot_id": "लॉट आईडी",
      "storage_location": "स्टोरेज स्थान",
      "bags": "बोरियां",
      "days_stored": "दिन संग्रहित",
      "rent_paid": "किराया भुगतान",
      "extend_storage": "बढ़ाएं",
      "withdraw_stock": "निकालें",
      "sell_now": "बेचें",
      "status_stored": "स्टोरेज में 📦",
      "status_pending": "भुगतान लंबित ⏳",
      
      // Sell Stock
      "sell_stock_title": "अपना स्टॉक बेचें",
      "post_new_lot": "नया लॉट पोस्ट करें",
      "active_listings": "सक्रिय लिस्टिंग",
      "buyer_offers": "खरीदार ऑफर",
      "quantity_quintals": "मात्रा (क्विंटल)",
      "expected_price": "अपेक्षित मूल्य (₹/क्विंटल)",
      "post_listing": "लिस्टिंग पोस्ट करें",
      "offer_received": "ऑफर प्राप्त",
      "accept_offer": "स्वीकार करें",
      "reject_offer": "अस्वीकार करें",
      "counter_offer": "काउंटर ऑफर",
      
      // Owner Dashboard
      "owner_dashboard": "मालिक डैशबोर्ड",
      "total_capacity": "कुल क्षमता",
      "occupied": "भरा हुआ",
      "occupancy_rate": "अधिभोग दर",
      "revenue_month": "राजस्व (महीना)",
      "chambers": "कक्ष",
      "chamber": "कक्ष",
      "view_chamber": "देखें",
      "farmer_name": "किसान",
      "contact": "संपर्क",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'hi', // default to Hindi
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;

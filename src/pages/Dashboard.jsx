import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Package, MapPin, TrendingUp, Calendar, Wallet, Clock } from 'lucide-react';
import { Header, BottomNav } from '../components/Common';
import { mockFarmer, mockBookings } from '../mockData';

const Dashboard = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isHindi = i18n.language === 'hi';

  const totalBags = mockBookings.reduce((sum, b) => sum + b.bags, 0);
  const totalRent = mockBookings.reduce((sum, b) => sum + b.totalCost, 0);

  const quickActions = [
    {
      title: t('find_storage'),
      titleHi: 'कोल्ड स्टोरेज खोजें',
      icon: MapPin,
      color: 'bg-primary',
      path: '/map'
    },
    {
      title: t('my_stock'),
      titleHi: 'मेरा स्टॉक',
      icon: Package,
      color: 'bg-accent',
      path: '/stock'
    },
    {
      title: t('sell_stock'),
      titleHi: 'स्टॉक बेचें',
      icon: TrendingUp,
      color: 'bg-blue-500',
      path: '/sell'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header 
        title={`${t('welcome')}, ${isHindi ? mockFarmer.nameHi : mockFarmer.name}`}
      />

      <div className="p-4 max-w-2xl mx-auto space-y-4">
        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card text-center">
            <Package className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{totalBags}</div>
            <div className="text-xs text-gray-600">{t('total_bags')}</div>
          </div>
          <div className="card text-center">
            <Calendar className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{mockBookings.length}</div>
            <div className="text-xs text-gray-600">{t('active_bookings')}</div>
          </div>
          <div className="card text-center">
            <Wallet className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">₹{(totalRent / 1000).toFixed(0)}k</div>
            <div className="text-xs text-gray-600">{t('monthly_rent')}</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            {isHindi ? 'त्वरित कार्य' : 'Quick Actions'}
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => navigate(action.path)}
                className={`${action.color} text-white p-4 rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all flex items-center gap-4`}
              >
                <div className="bg-white/20 p-3 rounded-lg">
                  <action.icon className="w-8 h-8" />
                </div>
                <span className="text-lg font-semibold flex-1 text-left">
                  {isHindi ? action.titleHi : action.title}
                </span>
                <ChevronRight className="w-6 h-6" />
              </button>
            ))}
          </div>
        </div>

        {/* Recent Bookings */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-gray-800">
              {t('my_bookings')}
            </h2>
            <button 
              onClick={() => navigate('/stock')}
              className="text-primary font-medium text-sm"
            >
              {isHindi ? 'सभी देखें →' : 'View All →'}
            </button>
          </div>

          <div className="space-y-3">
            {mockBookings.map((booking) => (
              <div key={booking.id} className="card">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="font-bold text-gray-800">
                      {isHindi ? booking.storageNameHi : booking.storageName}
                    </div>
                    <div className="text-sm text-gray-600">
                      {isHindi ? booking.commodityHi : booking.commodity}
                    </div>
                  </div>
                  <div className="bg-primary-50 text-primary px-3 py-1 rounded-full text-xs font-medium">
                    {t('status_stored')}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <div className="text-gray-500 text-xs">{t('bags')}</div>
                    <div className="font-semibold">{booking.bags}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">{t('days_stored')}</div>
                    <div className="font-semibold">{booking.daysStored}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">{t('rent_paid')}</div>
                    <div className="font-semibold">₹{(booking.totalCost / 1000).toFixed(0)}k</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Book Storage CTA */}
        <button
          onClick={() => navigate('/map')}
          className="btn-primary w-full text-lg"
        >
          🌾 {isHindi ? 'अपनी फसल बुक करें' : 'Book Your Crop Storage'}
        </button>
      </div>

      <BottomNav active="dashboard" />
    </div>
  );
};

import { ChevronRight } from 'lucide-react';

export default Dashboard;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Package, Calendar, MapPin, TrendingUp, AlertCircle, Plus } from 'lucide-react';
import { Header, BottomNav } from '../components/Common';
import { mockBookings } from '../mockData';

const MyStock = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isHindi = i18n.language === 'hi';
  const [selectedAction, setSelectedAction] = useState(null);

  const handleAction = (action, booking) => {
    setSelectedAction({ action, booking });
  };

  const ActionModal = () => {
    if (!selectedAction) return null;
    
    const { action, booking } = selectedAction;
    
    return (
      <div className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={() => setSelectedAction(null)}>
        <div className="bg-white rounded-t-2xl w-full p-6 max-w-2xl mx-auto" onClick={e => e.stopPropagation()}>
          <h3 className="text-xl font-bold mb-4">
            {action === 'extend' && (isHindi ? 'स्टोरेज बढ़ाएं' : 'Extend Storage')}
            {action === 'withdraw' && (isHindi ? 'स्टॉक निकालें' : 'Withdraw Stock')}
            {action === 'sell' && (isHindi ? 'स्टॉक बेचें' : 'Sell Stock')}
          </h3>
          
          <div className="card mb-4 bg-gray-50">
            <div className="text-sm font-semibold mb-2">
              {isHindi ? booking.storageNameHi : booking.storageName}
            </div>
            <div className="text-xs text-gray-600">
              {booking.bags} {t('bags')} • {booking.daysStored} {t('days_stored')}
            </div>
          </div>

          {action === 'extend' && (
            <div className="space-y-3">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  {isHindi ? 'अतिरिक्त महीने' : 'Additional Months'}
                </label>
                <select className="input-field">
                  <option>1 {isHindi ? 'महीना' : 'month'}</option>
                  <option>2 {isHindi ? 'महीने' : 'months'}</option>
                  <option>3 {isHindi ? 'महीने' : 'months'}</option>
                </select>
              </div>
              <div className="bg-primary-50 p-3 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span>{isHindi ? 'अतिरिक्त लागत' : 'Additional Cost'}</span>
                  <span className="font-bold text-primary">₹36,000</span>
                </div>
              </div>
            </div>
          )}

          {action === 'withdraw' && (
            <div className="space-y-3">
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg flex gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <div className="text-sm text-amber-800">
                  {isHindi 
                    ? 'स्टॉक निकालने के लिए कम से कम 24 घंटे पहले सूचना दें'
                    : 'Please provide at least 24 hours notice for withdrawal'}
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  {isHindi ? 'निकासी तिथि' : 'Withdrawal Date'}
                </label>
                <input type="date" className="input-field" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  {isHindi ? 'निकालने के लिए बोरियां' : 'Bags to Withdraw'}
                </label>
                <input 
                  type="number" 
                  placeholder={`Max: ${booking.bags}`}
                  className="input-field" 
                />
              </div>
            </div>
          )}

          {action === 'sell' && (
            <div className="space-y-3">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  {isHindi ? 'अपेक्षित मूल्य (₹/क्विंटल)' : 'Expected Price (₹/quintal)'}
                </label>
                <input 
                  type="number" 
                  placeholder="1800"
                  className="input-field" 
                />
              </div>
              <div className="text-sm text-gray-600">
                {isHindi 
                  ? 'आपका स्टॉक खरीदारों को दिखाई देगा और वे ऑफर कर सकेंगे'
                  : 'Your stock will be visible to buyers who can make offers'}
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button onClick={() => setSelectedAction(null)} className="btn-secondary flex-1">
              {t('cancel')}
            </button>
            <button 
              onClick={() => {
                setSelectedAction(null);
                if (action === 'sell') navigate('/sell');
              }}
              className="btn-primary flex-1"
            >
              {t('confirm')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title={t('my_stock_title')} />

      <div className="p-4 max-w-2xl mx-auto space-y-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="card text-center">
            <Package className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">
              {mockBookings.reduce((sum, b) => sum + b.bags, 0)}
            </div>
            <div className="text-xs text-gray-600">{t('total_bags')}</div>
          </div>
          <div className="card text-center">
            <Calendar className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">
              {Math.round(mockBookings.reduce((sum, b) => sum + b.daysStored, 0) / mockBookings.length)}
            </div>
            <div className="text-xs text-gray-600">{isHindi ? 'औसत दिन' : 'Avg Days'}</div>
          </div>
        </div>

        {/* Stock Lots */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            {isHindi ? 'सक्रिय लॉट' : 'Active Lots'}
          </h2>
          
          <div className="space-y-3">
            {mockBookings.map(booking => (
              <div key={booking.id} className="card">
                {/* Header */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="text-sm text-gray-500">{t('lot_id')}: {booking.id}</div>
                    <div className="font-bold text-gray-800 text-lg">
                      {isHindi ? booking.commodityHi : booking.commodity}
                    </div>
                  </div>
                  <div className="bg-primary-50 text-primary px-3 py-1 rounded-full text-xs font-medium">
                    {t('status_stored')}
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <MapPin className="w-4 h-4" />
                  <span>{isHindi ? booking.storageNameHi : booking.storageName}</span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
                  <div className="bg-gray-50 p-2 rounded-lg">
                    <div className="text-gray-500 text-xs">{t('bags')}</div>
                    <div className="font-bold text-gray-800">{booking.bags}</div>
                  </div>
                  <div className="bg-gray-50 p-2 rounded-lg">
                    <div className="text-gray-500 text-xs">{t('days_stored')}</div>
                    <div className="font-bold text-gray-800">{booking.daysStored}</div>
                  </div>
                  <div className="bg-gray-50 p-2 rounded-lg">
                    <div className="text-gray-500 text-xs">{t('rent_paid')}</div>
                    <div className="font-bold text-primary">₹{(booking.totalCost / 1000).toFixed(0)}k</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => handleAction('extend', booking)}
                    className="btn-secondary text-sm py-2 px-3"
                  >
                    <Calendar className="w-4 h-4 inline mr-1" />
                    {t('extend_storage')}
                  </button>
                  <button 
                    onClick={() => handleAction('withdraw', booking)}
                    className="btn-secondary text-sm py-2 px-3"
                  >
                    <Package className="w-4 h-4 inline mr-1" />
                    {t('withdraw_stock')}
                  </button>
                  <button 
                    onClick={() => handleAction('sell', booking)}
                    className="btn-accent text-sm py-2 px-3"
                  >
                    <TrendingUp className="w-4 h-4 inline mr-1" />
                    {t('sell_now')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Storage CTA */}
        <button
          onClick={() => navigate('/map')}
          className="btn-primary w-full"
        >
          <Plus className="w-5 h-5 inline mr-2" />
          {isHindi ? 'नया स्टोरेज बुक करें' : 'Book New Storage'}
        </button>
      </div>

      <BottomNav active="stock" />
      <ActionModal />
    </div>
  );
};

export default MyStock;

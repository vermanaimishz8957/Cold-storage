import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Package, TrendingUp, User, Phone, X, Check } from 'lucide-react';
import { Header, BottomNav } from '../components/Common';
import { mockListings, mockBookings } from '../mockData';

const SellStock = () => {
  const { t, i18n } = useTranslation();
  const isHindi = i18n.language === 'hi';
  const [showPostModal, setShowPostModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);

  const PostModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={() => setShowPostModal(false)}>
      <div className="bg-white rounded-t-2xl w-full p-6 max-w-2xl mx-auto max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">{t('post_new_lot')}</h3>
          <button onClick={() => setShowPostModal(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              {isHindi ? 'लॉट चुनें' : 'Select Lot'}
            </label>
            <select className="input-field">
              {mockBookings.map(b => (
                <option key={b.id} value={b.id}>
                  {b.id} - {isHindi ? b.commodityHi : b.commodity} ({b.bags} {t('bags')})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              {t('quantity_quintals')}
            </label>
            <input
              type="number"
              placeholder="150"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              {t('expected_price')}
            </label>
            <input
              type="number"
              placeholder="1800"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              {isHindi ? 'विवरण (वैकल्पिक)' : 'Description (Optional)'}
            </label>
            <textarea
              className="input-field h-24 resize-none"
              placeholder={isHindi ? 'अपने उत्पाद के बारे में...' : 'About your product...'}
            />
          </div>

          <div className="flex gap-3">
            <button onClick={() => setShowPostModal(false)} className="btn-secondary flex-1">
              {t('cancel')}
            </button>
            <button 
              onClick={() => setShowPostModal(false)}
              className="btn-primary flex-1"
            >
              {t('post_listing')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const OfferModal = () => {
    if (!selectedOffer) return null;
    
    return (
      <div className="fixed inset-0 bg-black/50 flex items-end z-50" onClick={() => setSelectedOffer(null)}>
        <div className="bg-white rounded-t-2xl w-full p-6 max-w-2xl mx-auto" onClick={e => e.stopPropagation()}>
          <h3 className="text-xl font-bold mb-4">{t('offer_received')}</h3>
          
          <div className="card bg-gray-50 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold">
                  {isHindi ? selectedOffer.buyerNameHi : selectedOffer.buyerName}
                </div>
                <div className="text-sm text-gray-600">
                  <Phone className="w-3 h-3 inline mr-1" />
                  9876543210
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-gray-500">{isHindi ? 'मात्रा' : 'Quantity'}</div>
                <div className="font-semibold">{selectedOffer.quantity} qt</div>
              </div>
              <div>
                <div className="text-gray-500">{isHindi ? 'ऑफर मूल्य' : 'Offer Price'}</div>
                <div className="font-semibold text-accent">₹{selectedOffer.pricePerQuintal}/qt</div>
              </div>
            </div>
          </div>

          <div className="bg-primary-50 p-3 rounded-lg mb-4">
            <div className="flex justify-between">
              <span className="font-medium">{isHindi ? 'कुल राशि' : 'Total Amount'}</span>
              <span className="font-bold text-xl text-primary">
                ₹{(selectedOffer.quantity * selectedOffer.pricePerQuintal).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button 
              onClick={() => setSelectedOffer(null)}
              className="btn-secondary"
            >
              <X className="w-4 h-4 inline mr-1" />
              {t('reject_offer')}
            </button>
            <button className="btn-secondary">
              <TrendingUp className="w-4 h-4 inline mr-1" />
              {t('counter_offer')}
            </button>
            <button className="btn-primary">
              <Check className="w-4 h-4 inline mr-1" />
              {t('accept_offer')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title={t('sell_stock_title')} />

      <div className="p-4 max-w-2xl mx-auto space-y-4">
        {/* Post New Lot Button */}
        <button
          onClick={() => setShowPostModal(true)}
          className="btn-primary w-full"
        >
          <Plus className="w-5 h-5 inline mr-2" />
          {t('post_new_lot')}
        </button>

        {/* Active Listings */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            {t('active_listings')}
          </h2>
          
          {mockListings.map(listing => (
            <div key={listing.id} className="card mb-3">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="font-bold text-gray-800 text-lg">
                    {isHindi ? listing.commodityHi : listing.commodity}
                  </div>
                  <div className="text-sm text-gray-600">
                    {listing.quantity} {isHindi ? 'क्विंटल' : 'quintals'}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">{isHindi ? 'अपेक्षित मूल्य' : 'Expected'}</div>
                  <div className="font-bold text-accent">₹{listing.expectedPrice}/qt</div>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-amber-600" />
                  <span className="font-semibold text-amber-900">
                    {listing.offers.length} {t('buyer_offers')}
                  </span>
                </div>
              </div>

              {/* Offers */}
              {listing.offers.map(offer => (
                <div 
                  key={offer.id}
                  onClick={() => setSelectedOffer(offer)}
                  className="border-2 border-gray-200 p-3 rounded-lg mb-2 hover:border-primary cursor-pointer transition-all"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">
                          {isHindi ? offer.buyerNameHi : offer.buyerName}
                        </div>
                        <div className="text-xs text-gray-600">
                          {offer.quantity} qt @ ₹{offer.pricePerQuintal}/qt
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-primary">
                        ₹{(offer.quantity * offer.pricePerQuintal / 1000).toFixed(0)}k
                      </div>
                      <div className="text-xs text-gray-500">{isHindi ? 'कुल' : 'Total'}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {mockListings.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-3" />
            <div className="text-gray-600 mb-2">
              {isHindi ? 'कोई सक्रिय लिस्टिंग नहीं' : 'No active listings'}
            </div>
            <button
              onClick={() => setShowPostModal(true)}
              className="text-primary font-medium"
            >
              {isHindi ? 'अपना पहला लॉट पोस्ट करें' : 'Post your first lot'}
            </button>
          </div>
        )}
      </div>

      <BottomNav active="sell" />
      {showPostModal && <PostModal />}
      <OfferModal />
    </div>
  );
};

export default SellStock;

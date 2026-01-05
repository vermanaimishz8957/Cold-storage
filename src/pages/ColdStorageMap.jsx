import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Navigation, Star, Filter, Search } from 'lucide-react';
import { Header, BottomNav } from '../components/Common';
import { mockColdStorages } from '../mockData';

const ColdStorageMap = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isHindi = i18n.language === 'hi';
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { id: 'all', label: t('filter_all') },
    { id: 'available', label: t('filter_available') },
    { id: 'nearby', label: t('filter_nearby') }
  ];

  const filteredStorages = mockColdStorages.filter(storage => {
    if (filter === 'available') return storage.available > 500;
    if (filter === 'nearby') return storage.location === 'Kannauj';
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header title={t('map_title')} showBack={true} />

      <div className="p-4 max-w-2xl mx-auto space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={t('search_location')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                filter === f.id
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600 border-2 border-gray-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="card relative h-64 bg-gray-100 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary mx-auto mb-2" />
              <div className="text-gray-600 font-medium">
                {isHindi ? 'मानचित्र दृश्य' : 'Map View'}
              </div>
              <div className="text-sm text-gray-500">
                {isHindi ? `${filteredStorages.length} स्टोरेज मिले` : `${filteredStorages.length} storages found`}
              </div>
            </div>
          </div>
          
          {/* Mock markers */}
          <div className="absolute top-1/4 left-1/3">
            <div className="w-8 h-8 bg-primary rounded-full border-4 border-white shadow-lg animate-pulse"></div>
          </div>
          <div className="absolute top-1/2 right-1/4">
            <div className="w-8 h-8 bg-accent rounded-full border-4 border-white shadow-lg"></div>
          </div>
          <div className="absolute bottom-1/4 left-1/2">
            <div className="w-8 h-8 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
          </div>
        </div>

        {/* Storage List */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            {isHindi ? 'उपलब्ध स्टोरेज' : 'Available Storages'}
          </h2>
          <div className="space-y-3">
            {filteredStorages.map(storage => (
              <div key={storage.id} className="card">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg mb-1">
                      {isHindi ? storage.nameHi : storage.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{isHindi ? storage.locationHi : storage.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-accent-50 text-accent px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-semibold">{storage.rating}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-3 text-sm">
                  <div>
                    <div className="text-gray-500 text-xs">{t('capacity')}</div>
                    <div className="font-semibold">{storage.capacity} qt</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">{t('available_space')}</div>
                    <div className="font-semibold text-primary">{storage.available} qt</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs">{t('rate_per_quintal')}</div>
                    <div className="font-semibold text-accent">₹{storage.ratePerQuintal}</div>
                  </div>
                </div>

                {/* Facilities */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {(isHindi ? storage.facilitiesHi : storage.facilities).slice(0, 3).map((facility, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-600">
                      ✓ {facility}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/booking?storageId=${storage.id}`)}
                    className="btn-primary flex-1"
                  >
                    {t('book_storage')}
                  </button>
                  <button className="btn-secondary px-4">
                    <Navigation className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav active="map" />
    </div>
  );
};

export default ColdStorageMap;

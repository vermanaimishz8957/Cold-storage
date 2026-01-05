import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Package, TrendingUp, Users, Thermometer, Eye, MapPin } from 'lucide-react';
import { Header } from '../components/Common';
import { mockChambers, mockColdStorages } from '../mockData';

const OwnerDashboard = () => {
  const { t, i18n } = useTranslation();
  const isHindi = i18n.language === 'hi';
  const [selectedChamber, setSelectedChamber] = useState(null);

  const storage = mockColdStorages[0]; // Shree Ganesh Storage
  const totalCapacity = mockChambers.reduce((sum, c) => sum + c.capacity, 0);
  const totalOccupied = mockChambers.reduce((sum, c) => sum + c.occupied, 0);
  const occupancyRate = Math.round((totalOccupied / totalCapacity) * 100);
  const monthlyRevenue = totalOccupied * storage.ratePerQuintal;

  const getOccupancyColor = (occupancy) => {
    if (occupancy >= 90) return 'bg-red-500';
    if (occupancy >= 70) return 'bg-amber-500';
    if (occupancy >= 50) return 'bg-primary';
    return 'bg-blue-500';
  };

  const ChamberModal = () => {
    if (!selectedChamber) return null;
    
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedChamber(null)}>
        <div className="bg-white rounded-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
          <h3 className="text-xl font-bold mb-4">
            {t('chamber')} {selectedChamber.id}
          </h3>
          
          <div className="space-y-3 mb-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{isHindi ? 'क्षमता' : 'Capacity'}</span>
              <span className="font-bold">{selectedChamber.capacity} qt</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{isHindi ? 'भरा हुआ' : 'Occupied'}</span>
              <span className="font-bold text-primary">{selectedChamber.occupied} qt</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{isHindi ? 'अधिभोग दर' : 'Occupancy'}</span>
              <span className="font-bold">{selectedChamber.occupancy}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">{isHindi ? 'तापमान' : 'Temperature'}</span>
              <span className="font-bold text-blue-600">{selectedChamber.temp}°C</span>
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
            <div 
              className={`h-4 rounded-full ${getOccupancyColor(selectedChamber.occupancy)}`}
              style={{ width: `${selectedChamber.occupancy}%` }}
            />
          </div>

          {/* Mock farmers in this chamber */}
          <div className="border-t pt-4">
            <h4 className="font-semibold mb-3">{isHindi ? 'किसान' : 'Farmers'} (3)</h4>
            <div className="space-y-2">
              {['Ram Prasad', 'Shyam Singh', 'Mohan Kumar'].map((name, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm bg-gray-50 p-2 rounded">
                  <span>{name}</span>
                  <span className="text-gray-600">{[200, 150, 50][idx]} qt</span>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setSelectedChamber(null)}
            className="btn-primary w-full mt-4"
          >
            {isHindi ? 'बंद करें' : 'Close'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={t('owner_dashboard')} />

      <div className="p-4 max-w-6xl mx-auto space-y-4">
        {/* Storage Info */}
        <div className="card bg-gradient-to-r from-primary to-primary-600 text-white">
          <div className="flex items-center gap-3 mb-3">
            <MapPin className="w-6 h-6" />
            <div>
              <h2 className="text-xl font-bold">
                {isHindi ? storage.nameHi : storage.name}
              </h2>
              <div className="text-white/90 text-sm">
                {isHindi ? storage.locationHi : storage.location}
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="card text-center">
            <Package className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{totalCapacity}</div>
            <div className="text-xs text-gray-600">{t('total_capacity')} (qt)</div>
          </div>
          
          <div className="card text-center">
            <Users className="w-8 h-8 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{totalOccupied}</div>
            <div className="text-xs text-gray-600">{t('occupied')} (qt)</div>
          </div>
          
          <div className="card text-center">
            <TrendingUp className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{occupancyRate}%</div>
            <div className="text-xs text-gray-600">{t('occupancy_rate')}</div>
          </div>
          
          <div className="card text-center">
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">₹{(monthlyRevenue / 100000).toFixed(1)}L</div>
            <div className="text-xs text-gray-600">{t('revenue_month')}</div>
          </div>
        </div>

        {/* Occupancy Progress */}
        <div className="card">
          <h3 className="font-bold text-gray-800 mb-3">
            {isHindi ? 'कुल अधिभोग' : 'Overall Occupancy'}
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="w-full bg-gray-200 rounded-full h-6">
                <div 
                  className={`h-6 rounded-full ${getOccupancyColor(occupancyRate)} flex items-center justify-center text-white text-xs font-bold`}
                  style={{ width: `${occupancyRate}%` }}
                >
                  {occupancyRate}%
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-gray-800">{totalOccupied}/{totalCapacity}</div>
              <div className="text-xs text-gray-600">{isHindi ? 'क्विंटल' : 'quintals'}</div>
            </div>
          </div>
        </div>

        {/* Chamber Heatmap */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-gray-800">
              {t('chambers')} ({mockChambers.length})
            </h2>
            <div className="flex gap-2 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-gray-600">&lt;50%</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-primary rounded"></div>
                <span className="text-gray-600">50-70%</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-amber-500 rounded"></div>
                <span className="text-gray-600">70-90%</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-gray-600">&gt;90%</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {mockChambers.map(chamber => (
              <div
                key={chamber.id}
                onClick={() => setSelectedChamber(chamber)}
                className={`${getOccupancyColor(chamber.occupancy)} text-white p-4 rounded-xl shadow-md cursor-pointer hover:shadow-lg active:scale-95 transition-all`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="text-white/90 text-xs">{t('chamber')}</div>
                    <div className="text-2xl font-bold">{chamber.id}</div>
                  </div>
                  <Eye className="w-5 h-5 text-white/80" />
                </div>
                
                <div className="text-sm mb-1">
                  <span className="font-semibold">{chamber.occupancy}%</span>
                  <span className="text-white/80 ml-1">{isHindi ? 'भरा' : 'full'}</span>
                </div>
                
                <div className="flex items-center gap-1 text-xs text-white/90">
                  <Thermometer className="w-3 h-3" />
                  <span>{chamber.temp}°C</span>
                </div>
                
                <div className="mt-2 pt-2 border-t border-white/20 text-xs text-white/90">
                  {chamber.occupied}/{chamber.capacity} qt
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h3 className="font-bold text-gray-800 mb-3">
            {isHindi ? 'हाल की गतिविधि' : 'Recent Activity'}
          </h3>
          <div className="space-y-2 text-sm">
            {[
              { farmer: 'Ram Prasad', action: 'booked', bags: 150, chamber: 2 },
              { farmer: 'Mohan Kumar', action: 'extended', bags: 80, chamber: 5 },
              { farmer: 'Shyam Singh', action: 'withdrew', bags: 50, chamber: 3 },
            ].map((activity, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <span className="font-semibold">{activity.farmer}</span>
                  <span className="text-gray-600 ml-2">
                    {activity.action === 'booked' && (isHindi ? 'बुक किया' : 'booked')}
                    {activity.action === 'extended' && (isHindi ? 'बढ़ाया' : 'extended')}
                    {activity.action === 'withdrew' && (isHindi ? 'निकाला' : 'withdrew')}
                  </span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{activity.bags} {isHindi ? 'बोरियां' : 'bags'}</div>
                  <div className="text-xs text-gray-500">
                    {t('chamber')} {activity.chamber}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ChamberModal />
    </div>
  );
};

export default OwnerDashboard;

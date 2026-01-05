import React from 'react';

export const LoadingSkeleton = ({ type = 'card', count = 1 }) => {
  const skeletons = {
    card: (
      <div className="card space-y-3">
        <div className="skeleton h-6 w-3/4"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-5/6"></div>
        <div className="skeleton h-10 w-full"></div>
      </div>
    ),
    list: (
      <div className="space-y-2">
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-5/6"></div>
        <div className="skeleton h-4 w-4/6"></div>
      </div>
    ),
    button: <div className="skeleton h-12 w-full"></div>,
    text: <div className="skeleton h-4 w-full"></div>,
  };

  return (
    <>
      {Array(count)
        .fill()
        .map((_, i) => (
          <div key={i}>{skeletons[type]}</div>
        ))}
    </>
  );
};

export const BottomNav = ({ active }) => {
  const { t } = useTranslation();
  
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard', path: '/dashboard' },
    { id: 'map', icon: MapPin, label: 'Find', path: '/map' },
    { id: 'stock', icon: Package, label: 'Stock', path: '/stock' },
    { id: 'sell', icon: TrendingUp, label: 'Sell', path: '/sell' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 pb-safe z-50">
      <div className="flex justify-around items-center h-16 max-w-2xl mx-auto">
        {navItems.map(item => (
          <a
            key={item.id}
            href={item.path}
            className={`flex flex-col items-center justify-center flex-1 h-full ${
              active === item.id ? 'text-primary' : 'text-gray-500'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs mt-1">{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
};

export const Header = ({ title, showBack = false, action }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  
  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en');
  };

  return (
    <header className="sticky top-0 bg-primary text-white shadow-lg z-40">
      <div className="flex items-center justify-between p-4 max-w-2xl mx-auto">
        <div className="flex items-center gap-3">
          {showBack && (
            <button onClick={() => navigate(-1)} className="p-1">
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          <h1 className="text-xl font-bold">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {action}
          <button
            onClick={toggleLanguage}
            className="px-3 py-1 bg-white/20 rounded-lg text-sm font-medium"
          >
            {i18n.language === 'en' ? 'हिं' : 'En'}
          </button>
        </div>
      </div>
    </header>
  );
};

import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, MapPin, Package, TrendingUp, ChevronLeft } from 'lucide-react';

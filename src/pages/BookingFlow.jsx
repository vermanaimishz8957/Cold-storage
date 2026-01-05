import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, Calendar, Package, CreditCard, MapPin } from 'lucide-react';
import { Header } from '../components/Common';
import { mockColdStorages, commodityTypes } from '../mockData';

const BookingFlow = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isHindi = i18n.language === 'hi';
  
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    storageId: searchParams.get('storageId') || 'CS001',
    bags: '',
    duration: '3',
    startDate: '',
    commodity: 'table_potato'
  });

  const selectedStorage = mockColdStorages.find(s => s.id === formData.storageId);
  const steps = [
    { num: 1, label: t('booking_step1'), icon: MapPin },
    { num: 2, label: t('booking_step2'), icon: Package },
    { num: 3, label: t('booking_step3'), icon: CreditCard }
  ];

  const totalCost = formData.bags && selectedStorage 
    ? parseInt(formData.bags) * selectedStorage.ratePerQuintal * parseInt(formData.duration)
    : 0;

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit booking
      setCurrentStep(4); // Confirmation
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate(-1);
    }
  };

  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header title={t('booking_confirmed')} />
        <div className="p-4 max-w-2xl mx-auto">
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              {t('booking_confirmed')}
            </h2>
            <p className="text-gray-600 mb-8">
              {isHindi 
                ? 'आपकी बुकिंग सफलतापूर्वक हो गई है' 
                : 'Your booking has been confirmed successfully'}
            </p>
            
            <div className="card text-left mb-6">
              <h3 className="font-bold mb-3">
                {isHindi ? 'बुकिंग विवरण' : 'Booking Details'}
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('storage_location')}</span>
                  <span className="font-semibold">{isHindi ? selectedStorage.nameHi : selectedStorage.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('bags')}</span>
                  <span className="font-semibold">{formData.bags}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('storage_duration')}</span>
                  <span className="font-semibold">{formData.duration} {isHindi ? 'महीने' : 'months'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t('total_cost')}</span>
                  <span className="font-semibold text-primary">₹{totalCost.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/dashboard')}
              className="btn-primary w-full"
            >
              {isHindi ? 'डैशबोर्ड पर जाएं' : 'Go to Dashboard'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={isHindi ? 'बुकिंग करें' : 'Book Storage'} showBack={true} />

      <div className="p-4 max-w-2xl mx-auto space-y-4">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((step, idx) => (
            <React.Fragment key={step.num}>
              <div className="flex flex-col items-center flex-1">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                  currentStep >= step.num 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {currentStep > step.num ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <step.icon className="w-6 h-6" />
                  )}
                </div>
                <div className={`text-xs font-medium text-center ${
                  currentStep >= step.num ? 'text-primary' : 'text-gray-400'
                }`}>
                  {step.label}
                </div>
              </div>
              {idx < steps.length - 1 && (
                <div className={`h-1 flex-1 ${
                  currentStep > step.num ? 'bg-primary' : 'bg-gray-200'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Step Content */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800">
              {t('select_storage_facility')}
            </h2>
            
            {mockColdStorages.map(storage => (
              <div
                key={storage.id}
                onClick={() => setFormData({ ...formData, storageId: storage.id })}
                className={`card cursor-pointer transition-all ${
                  formData.storageId === storage.id 
                    ? 'border-2 border-primary bg-primary-50' 
                    : 'hover:border-primary'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 mb-1">
                      {isHindi ? storage.nameHi : storage.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span>{isHindi ? storage.locationHi : storage.location}</span>
                    </div>
                    <div className="text-accent font-bold text-lg">
                      ₹{storage.ratePerQuintal}/{isHindi ? 'क्विंटल' : 'quintal'}
                    </div>
                  </div>
                  {formData.storageId === storage.id && (
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800">
              {isHindi ? 'फसल विवरण दर्ज करें' : 'Enter Crop Details'}
            </h2>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t('commodity_type')}
              </label>
              <select
                value={formData.commodity}
                onChange={(e) => setFormData({ ...formData, commodity: e.target.value })}
                className="input-field"
              >
                {commodityTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {isHindi ? type.labelHi : type.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t('number_of_bags')}
              </label>
              <input
                type="number"
                value={formData.bags}
                onChange={(e) => setFormData({ ...formData, bags: e.target.value })}
                placeholder="100"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t('storage_duration')}
              </label>
              <select
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="input-field"
              >
                <option value="1">1 {isHindi ? 'महीना' : 'month'}</option>
                <option value="2">2 {isHindi ? 'महीने' : 'months'}</option>
                <option value="3">3 {isHindi ? 'महीने' : 'months'}</option>
                <option value="4">4 {isHindi ? 'महीने' : 'months'}</option>
                <option value="6">6 {isHindi ? 'महीने' : 'months'}</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t('start_date')}
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="input-field"
              />
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800">
              {isHindi ? 'भुगतान विवरण' : 'Payment Summary'}
            </h2>

            <div className="card bg-primary-50">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{isHindi ? 'बोरियां' : 'Bags'}</span>
                  <span className="font-semibold">{formData.bags}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{isHindi ? 'दर' : 'Rate'}</span>
                  <span className="font-semibold">₹{selectedStorage.ratePerQuintal}/{isHindi ? 'क्विंटल' : 'qt'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{isHindi ? 'अवधि' : 'Duration'}</span>
                  <span className="font-semibold">{formData.duration} {isHindi ? 'महीने' : 'months'}</span>
                </div>
                <div className="border-t border-primary pt-2 flex justify-between">
                  <span className="font-bold">{t('total_cost')}</span>
                  <span className="font-bold text-xl text-primary">₹{totalCost.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-bold mb-3">{isHindi ? 'भुगतान विधि चुनें' : 'Select Payment Method'}</h3>
              <div className="space-y-2">
                <button className="w-full p-4 border-2 border-primary rounded-lg bg-primary-50 text-left font-medium">
                  💳 {isHindi ? 'UPI / डेबिट कार्ड' : 'UPI / Debit Card'}
                </button>
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg text-left font-medium">
                  🏦 {isHindi ? 'नेट बैंकिंग' : 'Net Banking'}
                </button>
                <button className="w-full p-4 border-2 border-gray-200 rounded-lg text-left font-medium">
                  💵 {isHindi ? 'स्टोरेज पर भुगतान' : 'Pay at Storage'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 pt-4 sticky bottom-0 bg-gray-50 pb-4">
          <button onClick={handleBack} className="btn-secondary flex-1">
            {t('back')}
          </button>
          <button 
            onClick={handleNext} 
            className="btn-primary flex-1"
            disabled={currentStep === 2 && !formData.bags}
          >
            {currentStep === 3 ? t('pay_now') : t('next')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingFlow;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Smartphone, CreditCard, Languages } from 'lucide-react';

const FarmerLogin = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [step, setStep] = useState('phone'); // phone or otp
  const [mobile, setMobile] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [otp, setOtp] = useState('');
  const [loginMethod, setLoginMethod] = useState('mobile'); // mobile or aadhaar

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'hi' : 'en');
  };

  const handleSendOTP = () => {
    if (loginMethod === 'mobile' && mobile.length === 10) {
      setStep('otp');
    } else if (loginMethod === 'aadhaar' && aadhaar.length === 12) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 6) {
      // Mock login success
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-600 flex flex-col">
      {/* Language Toggle */}
      <div className="p-4 flex justify-end">
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-lg font-medium"
        >
          <Languages className="w-5 h-5" />
          <span>{t('switch_language')}</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center px-6 pb-8">
        {/* Logo/Title */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl">
            <Package className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">{t('app_name')}</h1>
          <p className="text-white/90 text-lg">
            {i18n.language === 'hi' ? 'किसानों के लिए कोल्ड स्टोरेज प्रबंधन' : 'Cold Storage Management for Farmers'}
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md mx-auto w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">{t('login_title')}</h2>

          {step === 'phone' ? (
            <div className="space-y-4">
              {/* Login Method Tabs */}
              <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => setLoginMethod('mobile')}
                  className={`flex-1 py-2 rounded-md font-medium transition-all ${
                    loginMethod === 'mobile'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  <Smartphone className="w-5 h-5 inline mr-2" />
                  {i18n.language === 'hi' ? 'मोबाइल' : 'Mobile'}
                </button>
                <button
                  onClick={() => setLoginMethod('aadhaar')}
                  className={`flex-1 py-2 rounded-md font-medium transition-all ${
                    loginMethod === 'aadhaar'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-gray-600'
                  }`}
                >
                  <CreditCard className="w-5 h-5 inline mr-2" />
                  {i18n.language === 'hi' ? 'आधार' : 'Aadhaar'}
                </button>
              </div>

              {loginMethod === 'mobile' ? (
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    {t('enter_mobile')}
                  </label>
                  <input
                    type="tel"
                    maxLength="10"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                    placeholder="9876543210"
                    className="input-field"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    {t('enter_aadhaar')}
                  </label>
                  <input
                    type="tel"
                    maxLength="12"
                    value={aadhaar}
                    onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                    placeholder="1234 5678 9012"
                    className="input-field"
                  />
                </div>
              )}

              <button onClick={handleSendOTP} className="btn-primary w-full">
                {t('send_otp')}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  {t('enter_otp')}
                </label>
                <p className="text-sm text-gray-500 mb-3">
                  {i18n.language === 'hi' 
                    ? `${loginMethod === 'mobile' ? mobile : aadhaar} पर भेजा गया OTP दर्ज करें`
                    : `Enter OTP sent to ${loginMethod === 'mobile' ? mobile : aadhaar}`}
                </p>
                <input
                  type="tel"
                  maxLength="6"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  className="input-field text-center text-2xl tracking-widest"
                />
              </div>

              <button onClick={handleVerifyOTP} className="btn-primary w-full">
                {t('verify_login')}
              </button>

              <button
                onClick={() => setStep('phone')}
                className="btn-secondary w-full"
              >
                {t('back')}
              </button>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="text-center mt-6 text-white/80 text-sm">
          <p>{i18n.language === 'hi' ? 'उत्तर प्रदेश सरकार द्वारा समर्थित' : 'Supported by UP Government'}</p>
        </div>
      </div>
    </div>
  );
};

import { Package } from 'lucide-react';

export default FarmerLogin;


import React from 'react';
import { NicheDetail, NicheType, PricingModel } from '../types';
import { NICHE_DETAILS } from '../constants';

interface WhiteLabelOfferProps {
  selectedNicheType: NicheType;
  pricing: PricingModel;
}

const WhiteLabelOffer: React.FC<WhiteLabelOfferProps> = ({ selectedNicheType, pricing }) => {
  const nicheDetail: NicheDetail | undefined = NICHE_DETAILS[selectedNicheType];

  return (
    <div className="p-6 md:p-8 lg:p-10 bg-white shadow-lg rounded-xl max-w-4xl mx-auto w-full text-center">
      <h2 className="text-3xl font-extrabold text-blue-800 mb-6 md:mb-8 animate-fade-in-down">
        عرض الـ White Label الخاص بك لوكيل {selectedNicheType} 💰
      </h2>
      <p className="text-lg text-gray-700 mb-8 md:mb-10 leading-relaxed">
        وصلنا للخطوة الأهم: كيف نحقق "الحرية المالية"؟
        هنا نضع نموذج تسعير مقترح لوكيل المبيعات الذكي لنيتش
        <span className="font-semibold text-blue-600"> {selectedNicheType} </span>
        الذي قمنا ببنائه. هذا النموذج قابل للبيع لتجار الوكالات تحت نظام الـ White Label:
      </p>

      {nicheDetail && (
        <p className="text-xl text-green-700 font-bold mb-8 leading-relaxed">
          {nicheDetail.marketingPitch}
        </p>
      )}

      <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-10">
        <div className="flex-1 p-8 bg-gradient-to-br from-purple-50 to-white rounded-xl shadow-xl border border-purple-200 transform hover:scale-105 transition-all duration-300 ease-in-out w-full md:max-w-md">
          <h3 className="text-2xl font-bold text-purple-700 mb-4">رسوم التركيب لمرة واحدة</h3>
          <p className="text-5xl font-extrabold text-purple-900 mb-4">
            {pricing.installationFee.amount.toLocaleString('ar-DZ')} {pricing.installationFee.currency}
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            {pricing.installationFee.description}
          </p>
          <p className="text-sm text-purple-600 italic leading-relaxed">
            {pricing.installationFee.valueProposition}
          </p>
        </div>

        <div className="flex-1 p-8 bg-gradient-to-br from-green-50 to-white rounded-xl shadow-xl border border-green-200 transform hover:scale-105 transition-all duration-300 ease-in-out w-full md:max-w-md">
          <h3 className="text-2xl font-bold text-green-700 mb-4">الاشتراك الشهري</h3>
          <p className="text-5xl font-extrabold text-green-900 mb-4">
            {pricing.monthlySubscription.amount.toLocaleString('ar-DZ')} {pricing.monthlySubscription.currency}
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            {pricing.monthlySubscription.description}
          </p>
          <p className="text-sm text-green-600 italic leading-relaxed">
            {pricing.monthlySubscription.valueProposition}
          </p>
        </div>
      </div>

      <p className="text-xl text-blue-700 font-bold mt-10 leading-relaxed">
        بهذا النموذج، أنت تبيع القيمة والفعالية للتاجر،
        وتحقق دخلًا متكررًا (Recurring Revenue) يضمن لك الحرية المالية إن شاء الله!
        {' '}
        يلا بينا نخدمو دراهم صحاح! 🇩🇿💰
      </p>
    </div>
  );
};

export default WhiteLabelOffer;

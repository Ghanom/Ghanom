
import React from 'react';
import { NicheDetail } from '../types';

interface SellingStrategyProps {
  selectedNiche: NicheDetail;
}

const SellingStrategy: React.FC<SellingStrategyProps> = ({ selectedNiche }) => {
  return (
    <div className="p-6 md:p-8 lg:p-10 bg-white shadow-lg rounded-xl max-w-4xl mx-auto w-full text-center">
      <h2 className="text-3xl font-extrabold text-blue-800 mb-6 md:mb-8 animate-fade-in-down">
        استراتيجية البيع لـ: {selectedNiche.type} 🎯
      </h2>
      <p className="text-lg text-gray-700 mb-8 md:mb-10 leading-relaxed">
        الآن، لنستعرض 3 ميزات تسويقية قوية "تحدي" ستجذب التجار في نيتش
        <span className="font-semibold text-blue-600"> {selectedNiche.type} </span>
        وتقنعهم بفاعلية وكيل المبيعات الذكي:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {selectedNiche.sellingFeatures.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-lg shadow-md border border-blue-100 transform hover:scale-105 transition-all duration-300 ease-in-out"
          >
            <div className="text-4xl mb-4 text-blue-600">
              {index === 0 && '📈'}
              {index === 1 && '💡'}
              {index === 2 && '⚙️'}
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h3>
            <p className="text-base text-gray-600 text-center">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SellingStrategy;

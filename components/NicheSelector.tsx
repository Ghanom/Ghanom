
import React from 'react';
import { NicheDetail, NicheType } from '../types';
import Button from './Button';

interface NicheSelectorProps {
  niches: NicheDetail[];
  onSelectNiche: (niche: NicheType) => void;
}

const NicheSelector: React.FC<NicheSelectorProps> = ({ niches, onSelectNiche }) => {
  return (
    <div className="p-6 md:p-8 lg:p-10 bg-white shadow-lg rounded-xl max-w-4xl mx-auto w-full text-center">
      <h2 className="text-3xl font-extrabold text-blue-800 mb-6 md:mb-8 animate-fade-in-down">
        أهلاً بك شريكي! لنبدأ رحلة النجاح 🚀
      </h2>
      <p className="text-lg text-gray-700 mb-8 md:mb-10 leading-relaxed">
        الخطوة الأولى هي تحديد النيتش الذي سنبني له وكيل المبيعات الذكي.
        {' '}
        اختر المجال الذي تراه واعدًا في السوق الجزائري:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {niches.map((niche) => (
          <div
            key={niche.type}
            className="group flex flex-col items-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 cursor-pointer border border-gray-200"
            onClick={() => onSelectNiche(niche.type)}
          >
            <div className="text-5xl mb-4 text-blue-600 group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300 ease-in-out">
              {/* Using placeholder icons or could use actual SVG icons */}
              {niche.type === NicheType.WOMEN_CLOTHING && '👗'}
              {niche.type === NicheType.RESTAURANT && '🍽️'}
              {niche.type === NicheType.CLINIC && '🏥'}
              {niche.type === NicheType.CAR_RENTAL && '🚗'}
              {niche.type === NicheType.PHARMACY && '💊'}
              {niche.type === NicheType.FITNESS_CENTER && '💪'}
              {niche.type === NicheType.BEAUTY_SALON && '💅'}
              {niche.type === NicheType.TRAINING_CENTER && '🎓'}
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">{niche.type}</h3>
            <p className="text-base text-gray-600 text-center flex-grow">
              {niche.description}
            </p>
            <Button onClick={() => onSelectNiche(niche.type)} variant="outline" className="mt-6 w-full">
              اختر هذا النيتش
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NicheSelector;

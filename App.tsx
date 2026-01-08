
import React, { useState, useCallback } from 'react';
import { NicheType, Step, NicheDetail } from './types';
import { NICHE_DETAILS, TOTAL_STEPS, PRICING_MODEL } from './constants';
import NicheSelector from './components/NicheSelector';
import SellingStrategy from './components/SellingStrategy';
import SendPulseFlowDesign from './components/SendPulseFlowDesign';
import AIAgentTraining from './components/AIAgentTraining';
import WhiteLabelOffer from './components/WhiteLabelOffer';
import ProgressBar from './components/ProgressBar';
import Button from './components/Button';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.NICHE_SELECTION);
  const [selectedNicheType, setSelectedNicheType] = useState<NicheType | null>(null);

  const stepsInfo = [
    { title: 'تحديد النيتش', description: 'اختر مجال عملك المستهدف' },
    { title: 'استراتيجية البيع', description: 'ميزات تسويقية لجذب التجار' },
    { title: 'تصميم التدفق', description: 'بناء Flow SendPulse خطوة بخطوة' },
    { title: 'تدريب الـ AI', description: 'تخصيص وكيل المبيعات الذكي' },
    { title: 'عرض White Label', description: 'نموذج التسعير للحرية المالية' },
  ];

  const handleSelectNiche = useCallback((niche: NicheType) => {
    setSelectedNicheType(niche);
    setCurrentStep(Step.SELLING_STRATEGY);
  }, []);

  const handleNextStep = useCallback(() => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => (prev + 1) as Step);
    }
  }, [currentStep]);

  const handlePrevStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step);
    }
  }, [currentStep]);

  const selectedNicheDetail: NicheDetail | undefined = selectedNicheType
    ? NICHE_DETAILS[selectedNicheType]
    : undefined;

  const renderCurrentStepComponent = () => {
    switch (currentStep) {
      case Step.NICHE_SELECTION:
        return <NicheSelector niches={Object.values(NICHE_DETAILS)} onSelectNiche={handleSelectNiche} />;
      case Step.SELLING_STRATEGY:
        return selectedNicheDetail ? (
          <SellingStrategy selectedNiche={selectedNicheDetail} />
        ) : (
          <p className="text-red-500">الرجاء اختيار نيتش أولاً.</p>
        );
      case Step.SENDPULSE_FLOW:
        return selectedNicheType ? (
          <SendPulseFlowDesign selectedNicheType={selectedNicheType} />
        ) : (
          <p className="text-red-500">الرجاء اختيار نيتش أولاً.</p>
        );
      case Step.AI_AGENT_TRAINING:
        return selectedNicheDetail ? (
          <AIAgentTraining selectedNiche={selectedNicheDetail} />
        ) : (
          <p className="text-red-500">الرجاء اختيار نيتش أولاً.</p>
        );
      case Step.WHITE_LABEL_OFFER:
        return selectedNicheType ? (
          <WhiteLabelOffer selectedNicheType={selectedNicheType} pricing={PRICING_MODEL} />
        ) : (
          <p className="text-red-500">الرجاء اختيار نيتش أولاً.</p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-900 drop-shadow-md leading-tight">
          Conversation Architect
        </h1>
        <p className="mt-3 text-lg sm:text-xl text-gray-700 font-medium">
          بناء وكيل مبيعات ذكي لكل نيتش مع SendPulse و AI
        </p>
        {selectedNicheType && (
          <p className="mt-2 text-md sm:text-lg text-blue-600 font-semibold">
            النيتش الحالي: <span className="text-purple-700">{selectedNicheType}</span>
          </p>
        )}
      </header>

      <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} steps={stepsInfo} />

      <main className="w-full flex-grow flex justify-center items-center py-6">
        {renderCurrentStepComponent()}
      </main>

      <footer className="w-full max-w-5xl flex justify-between mt-8 p-4 bg-white rounded-lg shadow-md sticky bottom-0 z-10 border-t border-gray-200">
        <Button onClick={handlePrevStep} disabled={currentStep === Step.NICHE_SELECTION} variant="secondary">
          العودة
        </Button>
        {currentStep < TOTAL_STEPS ? (
          <Button onClick={handleNextStep} disabled={currentStep === Step.NICHE_SELECTION && !selectedNicheType}>
            الخطوة التالية
          </Button>
        ) : (
          <Button onClick={() => setCurrentStep(Step.NICHE_SELECTION)}>
            ابدأ نيتش جديد
          </Button>
        )}
      </footer>
    </div>
  );
};

export default App;


import React, { useState, useCallback } from 'react';
import { NicheDetail, NicheType, SendPulseFlowTemplate, SendPulseFlowElement, FlowLevel } from '../types';
import { NICHE_DETAILS, SENDPULSE_TERMS } from '../constants';
import Button from './Button';
import FlowVisualizer from './FlowVisualizer';
import FlowGuidanceModal from './FlowGuidanceModal';
import { flowGuidanceMap, FlowElementGuidance } from '../flowGuidanceContent';

interface SendPulseFlowDesignProps {
  selectedNicheType: NicheType;
}

const SendPulseFlowDesign: React.FC<SendPulseFlowDesignProps> = ({ selectedNicheType }) => {
  const [selectedFlowTemplateId, setSelectedFlowTemplateId] = useState<string | null>(null);
  const [isGuidanceModalOpen, setIsGuidanceModalOpen] = useState(false);
  const [selectedElementForGuidance, setSelectedElementForGuidance] = useState<SendPulseFlowElement | null>(null);
  const [isGeneralGuidanceModalOpen, setIsGeneralGuidanceModalOpen] = useState(false);


  const nicheDetail: NicheDetail | undefined = NICHE_DETAILS[selectedNicheType];
  const flowTemplates: SendPulseFlowTemplate[] = nicheDetail ? nicheDetail.sendPulseFlowTemplates : [];

  const selectedFlowTemplate: SendPulseFlowTemplate | undefined = selectedFlowTemplateId
    ? flowTemplates.find((template) => template.id === selectedFlowTemplateId)
    : undefined;

  const handleElementClick = useCallback((element: SendPulseFlowElement) => {
    setSelectedElementForGuidance(element);
    setIsGuidanceModalOpen(true);
  }, []);

  const closeGuidanceModal = useCallback(() => {
    setIsGuidanceModalOpen(false);
    setSelectedElementForGuidance(null);
  }, []);

  const openGeneralGuidanceModal = useCallback(() => {
    setIsGeneralGuidanceModalOpen(true);
  }, []);

  const closeGeneralGuidanceModal = useCallback(() => {
    setIsGeneralGuidanceModalOpen(false);
  }, []);


  const currentElementGuidance: FlowElementGuidance | null = selectedElementForGuidance
    ? flowGuidanceMap[selectedElementForGuidance.type] || null
    : null;

  const generalFlowDesignGuidance: FlowElementGuidance | null = flowGuidanceMap['COMMON_FLOW_ERRORS'] || null;


  // Group flows by level
  const flowsByLevel: Record<FlowLevel, SendPulseFlowTemplate[]> = Object.values(FlowLevel).reduce((acc, level) => {
    acc[level] = flowTemplates.filter(flow => flow.level === level);
    return acc;
  }, {} as Record<FlowLevel, SendPulseFlowTemplate[]>);


  return (
    <div className="p-6 md:p-8 lg:p-10 bg-white shadow-lg rounded-xl max-w-5xl mx-auto w-full text-center">
      <h2 className="text-3xl font-extrabold text-blue-800 mb-6 md:mb-8 animate-fade-in-down">
        تصميم التدفق (Flow) في SendPulse لـ {selectedNicheType} 📊
      </h2>
      <p className="text-lg text-gray-700 mb-8 md:mb-10 leading-relaxed">
        الآن سنقوم بتصميم تدفقات SendPulse لوكيل المبيعات الذكي.
        اختر أحد التدفقات المقترحة لنيتش
        <span className="font-semibold text-blue-600"> {selectedNicheType} </span>
        لترى كيف يتم بناءه خطوة بخطوة:
      </p>

      {!selectedFlowTemplate ? (
        <div className="flex flex-col gap-8">
          {Object.values(FlowLevel).map(level => {
            const levelFlows = flowsByLevel[level];
            if (levelFlows.length === 0) return null; // Don't render if no flows for this level

            return (
              <div key={level} className="mb-8">
                <h3 className="text-2xl font-bold text-indigo-700 mb-4 text-right">
                  {level}
                </h3>
                <p className="text-base text-gray-600 mb-6 text-right">
                  {level === FlowLevel.LEVEL_1_PROFESSIONAL_BOT && "أتمتة الردود الشائعة وعرض الكتالوج لتبسيط التفاعل الأولي."}
                  {level === FlowLevel.LEVEL_2_AGENT_AI && "فهم نية العميل، تقديم نصائح ذكية، وعروض Upselling بمساعدة الذكاء الاصطناعي."}
                  {level === FlowLevel.LEVEL_3_AUTOMATION_AGENT && "إغلاق البيع، جمع بيانات الشحن كاملة، وتحديث الـ CRM أوتوماتيكياً لنظام مبيعات 24/7."}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  {levelFlows.map((template) => (
                    <div
                      key={template.id}
                      className="flex flex-col items-center p-6 bg-gradient-to-br from-indigo-50 to-white rounded-lg shadow-md border border-indigo-100 hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 cursor-pointer"
                      onClick={() => setSelectedFlowTemplateId(template.id)}
                    >
                      <div className="text-4xl mb-4 text-indigo-600">
                        {template.level === FlowLevel.LEVEL_1_PROFESSIONAL_BOT && '📄'}
                        {template.level === FlowLevel.LEVEL_2_AGENT_AI && '🧠'}
                        {template.level === FlowLevel.LEVEL_3_AUTOMATION_AGENT && '🏆'}
                      </div>
                      <h4 className="text-2xl font-bold text-gray-800 mb-3">{template.name.split(': ')[1] || template.name}</h4> {/* Remove level prefix */}
                      <p className="text-base text-gray-600 text-center flex-grow mb-6">
                        {template.shortDescription}
                      </p>
                      <Button onClick={() => setSelectedFlowTemplateId(template.id)} variant="primary" className="mt-auto w-full">
                        اختر هذا التدفق
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div>
          <h3 className="text-2xl font-bold text-blue-700 mb-4">{selectedFlowTemplate.name}</h3>
          <p className="text-base text-gray-700 mb-6">{selectedFlowTemplate.shortDescription}</p>

          {selectedFlowTemplate.screenshotUrl && (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg shadow-md border border-gray-200">
              <h4 className="text-xl font-semibold text-gray-800 mb-4">مثال على شكل التدفق في SendPulse</h4>
              <div className="relative overflow-hidden rounded-lg shadow-xl group hover:shadow-2xl transition-all duration-300 ease-in-out">
                <img
                  src={selectedFlowTemplate.screenshotUrl}
                  alt={`Conceptual layout for ${selectedFlowTemplate.name}`}
                  className="w-full h-auto object-cover rounded-lg group-hover:scale-105 transition-transform duration-500 ease-in-out"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
            </div>
          )}

          <p className="text-base text-gray-700 mb-6 font-medium">
            انقر على أي بلوك أدناه لترى شرحاً مفصلاً عنه وكيفية إعداده في SendPulse.
          </p>
          <FlowVisualizer elements={selectedFlowTemplate.elements} onElementClick={handleElementClick} />
          <div className="flex justify-between mt-8">
            <Button onClick={() => setSelectedFlowTemplateId(null)} variant="secondary">
              العودة لاختيار التدفق
            </Button>
            <Button onClick={openGeneralGuidanceModal} variant="outline">
              نصائح عامة لتصميم التدفقات 💡
            </Button>
          </div>
        </div>
      )}

       <p className="text-base text-gray-700 mt-8 leading-relaxed font-semibold text-blue-700">
        تذكر: المفتاح هو تجربة مستخدم سلسة وجمع بيانات دقيقة. ركز على تصميم رسائل واضحة ومباشرة.
      </p>

      <FlowGuidanceModal
        isOpen={isGuidanceModalOpen}
        onClose={closeGuidanceModal}
        guidance={currentElementGuidance}
      />
      {/* New Modal for General Guidance */}
      <FlowGuidanceModal
        isOpen={isGeneralGuidanceModalOpen}
        onClose={closeGeneralGuidanceModal}
        guidance={generalFlowDesignGuidance}
      />
    </div>
  );
};

export default SendPulseFlowDesign;

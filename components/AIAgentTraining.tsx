
import React, { useState, useEffect } from 'react';
import { NicheDetail } from '../types';
import Button from './Button';

interface AIAgentTrainingProps {
  selectedNiche: NicheDetail;
}

const AIAgentTraining: React.FC<AIAgentTrainingProps> = ({ selectedNiche }) => {
  const [editableAiContext, setEditableAiContext] = useState<string>(selectedNiche.aiContext);
  const [copied, setCopied] = useState(false);

  // Update editableAiContext when selectedNiche changes
  useEffect(() => {
    setEditableAiContext(selectedNiche.aiContext);
  }, [selectedNiche]);

  const handleCopy = () => {
    navigator.clipboard.writeText(editableAiContext);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Reset copied state after 2 seconds
  };

  const handleReset = () => {
    setEditableAiContext(selectedNiche.aiContext);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditableAiContext(e.target.value);
  };

  return (
    <div className="p-6 md:p-8 lg:p-10 bg-white shadow-lg rounded-xl max-w-4xl mx-auto w-full text-center">
      <h2 className="text-3xl font-extrabold text-blue-800 mb-6 md:mb-8 animate-fade-in-down">
        تدريب وكيل الذكاء الاصطناعي لـ: {selectedNiche.type} 🧠
      </h2>
      <p className="text-lg text-gray-700 mb-8 md:mb-10 leading-relaxed">
        هذا هو "Context" أو "Prompt" الجاهز الذي ستضعه في نظام الـ AI (مثل Gemini API أو أي نظام AI آخر مرتبط بـ SendPulse)
        ليتصرف البوت كخبير مبيعات حقيقي في نيتش
        <span className="font-semibold text-blue-600"> {selectedNiche.type} </span>
        .
        يمكنك تعديل هذا النص مباشرة ليناسب رؤيتك لكيفية عمل البوت.
      </p>

      <div className="relative bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-inner text-right font-mono text-sm text-gray-800 leading-relaxed mb-6">
        <textarea
          className="w-full h-96 resize-y bg-transparent focus:outline-none text-right"
          value={editableAiContext}
          onChange={handleChange}
          aria-label="تعديل سياق تدريب وكيل الذكاء الاصطناعي"
        />
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          <Button
            onClick={handleCopy}
            variant="primary"
            className="px-4 py-2 text-sm"
          >
            {copied ? 'تم النسخ!' : 'انسخ النص'}
          </Button>
          <Button
            onClick={handleReset}
            variant="secondary"
            className="px-4 py-2 text-sm"
          >
            إعادة تعيين
          </Button>
        </div>
      </div>

      <p className="text-base text-gray-700 mt-4 leading-relaxed">
        هذا الـ Prompt مصمم ليعطي البوت شخصية واضحة وأهداف محددة لضمان أفضل أداء. لا تتردد في تعديله لتناسب احتياجاتك تمامًا!
      </p>
    </div>
  );
};

export default AIAgentTraining;

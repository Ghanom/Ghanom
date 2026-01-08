
import React from 'react';
import { FlowElementGuidance } from '../flowGuidanceContent';
import Button from './Button';

interface FlowGuidanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  guidance: FlowElementGuidance | null;
}

const FlowGuidanceModal: React.FC<FlowGuidanceModalProps> = ({ isOpen, onClose, guidance }) => {
  if (!isOpen || !guidance) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div
        className="bg-white rounded-xl shadow-2xl p-6 md:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto transform scale-100 opacity-100 animate-fade-in-up"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h3 id="modal-title" className="text-2xl font-extrabold text-blue-800 flex items-center">
            <span className="text-3xl ml-2">{guidance.icon}</span> {guidance.title}
          </h3>
          <Button onClick={onClose} variant="secondary" className="px-4 py-2 text-sm">
            إغلاق
          </Button>
        </div>

        <div className="text-right text-gray-700 leading-relaxed space-y-4">
          <div>
            <h4 className="font-bold text-lg text-blue-700 mb-2">ما هو هذا البلوك؟</h4>
            <p className="text-base">{guidance.whatItIs}</p>
          </div>

          <div>
            <h4 className="font-bold text-lg text-blue-700 mb-2">لماذا نستخدمه؟</h4>
            <p className="text-base">{guidance.whyUseIt}</p>
          </div>

          <div>
            <h4 className="font-bold text-lg text-blue-700 mb-2">كيفية الإعداد في SendPulse:</h4>
            <pre className="bg-gray-50 p-4 rounded-md text-sm whitespace-pre-wrap font-mono border border-gray-200">
              {guidance.configurationTips}
            </pre>
          </div>

          <div>
            <h4 className="font-bold text-lg text-blue-700 mb-2">أفضل الممارسات:</h4>
            <pre className="bg-gray-50 p-4 rounded-md text-sm whitespace-pre-wrap font-mono border border-gray-200">
              {guidance.bestPractices}
            </pre>
          </div>
        </div>

        <div className="mt-8 flex justify-end border-t pt-4">
          <Button onClick={onClose} variant="primary">
            فهمت!
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FlowGuidanceModal;

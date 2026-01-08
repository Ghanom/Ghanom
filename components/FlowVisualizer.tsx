
import React from 'react';
import { SendPulseFlowElement } from '../types';
import { flowGuidanceMap } from '../flowGuidanceContent';
import { SENDPULSE_TERMS } from '../constants';

interface FlowVisualizerProps {
  elements: SendPulseFlowElement[];
  onElementClick: (element: SendPulseFlowElement) => void;
}

const FlowVisualizer: React.FC<FlowVisualizerProps> = ({ elements, onElementClick }) => {
  return (
    <div className="flex flex-col items-center w-full text-right p-4">
      {elements.map((element, index) => (
        <React.Fragment key={element.id}>
          <button
            type="button"
            onClick={() => onElementClick(element)}
            className={`flex flex-col w-full max-w-2xl bg-white shadow-md rounded-lg p-4 mb-4 relative text-right transition-all duration-200 ease-in-out hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${element.type === SENDPULSE_TERMS.FILTER ? 'border-2 border-purple-400' : 'border border-gray-200'}`}
            style={{ marginRight: element.indent ? `${element.indent * 20}px` : '0px' }}
            aria-label={`عرض تفاصيل البلوك: ${element.label}`}
          >
            <div className="flex items-center mb-2">
              <span className={`text-xl ml-2 ${element.type === SENDPULSE_TERMS.FILTER ? 'text-purple-600' : 'text-blue-600'}`}>
                {flowGuidanceMap[element.type]?.icon || '⚙️'}
              </span>
              <span className="text-xl font-bold text-gray-800">{element.label}</span>
              <span className={`mr-auto px-3 py-1 text-xs font-semibold rounded-full ${element.type === SENDPULSE_TERMS.MESSAGE ? 'bg-green-100 text-green-800' : element.type === SENDPULSE_TERMS.USER_INPUT ? 'bg-yellow-100 text-yellow-800' : element.type === SENDPULSE_TERMS.FILTER ? 'bg-purple-100 text-purple-800' : element.type === SENDPULSE_TERMS.API_IA ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                {element.type}
              </span>
            </div>
            
            <p className="text-base text-gray-700 mb-2">{element.description}</p>
            {element.detail && <p className="text-sm text-gray-500 mb-1">**التفاصيل:** {element.detail}</p>}
            {element.saveToVariable && <p className="text-sm text-gray-500 mb-1">**حفظ في متغير:** {element.saveToVariable}</p>}
            {element.validation && <p className="text-sm text-gray-500 mb-1">**التحقق:** {element.validation}</p>}

            {element.type === SENDPULSE_TERMS.FILTER && (
              <div className="mt-2 p-2 bg-purple-50 rounded-md">
                <p className="text-sm font-semibold text-purple-700 mb-1">الشرط: {element.condition}</p>
                {element.ifTrue && <p className="text-sm text-green-700">✅ إذا كانت النتيجة صحيحة: {element.ifTrue}</p>}
                {element.ifFalse && <p className="text-sm text-red-700">❌ إذا كانت النتيجة خاطئة: {element.ifFalse}</p>}
              </div>
            )}
          </button>
          {/* Arrow / Connector between elements */}
          {index < elements.length - 1 && element.type !== SENDPULSE_TERMS.SUSPENDRE && ( // Don't draw arrow after Suspendre
             <div 
               className="w-1 bg-gradient-to-b from-blue-300 to-blue-500 h-8 mb-4 -mt-2 rounded-full"
               style={{ marginRight: element.indent ? `${element.indent * 20}px` : '0px' }} // Indent arrow too
             ></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default FlowVisualizer;

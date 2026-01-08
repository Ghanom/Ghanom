
import React from 'react';

interface StepInfo {
  title: string;
  description: string;
}

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  steps: StepInfo[];
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps, steps }) => {
  const progressWidth = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="w-full max-w-5xl mx-auto mb-8">
      <div className="bg-gray-200 rounded-full h-3">
        <div
          className="bg-blue-600 h-3 rounded-full transition-all duration-500 ease-in-out"
          style={{ width: `${progressWidth}%` }}
        ></div>
      </div>
      <div className="flex justify-between mt-2 text-sm text-gray-600 flex-wrap -mx-2"> {/* Added -mx-2 for padding */}
        {steps.map((step, index) => (
          <div
            key={index}
            className={`flex-1 text-center px-2 flex flex-col items-center ${
              index + 1 === currentStep ? 'text-blue-700 font-bold' : 'text-gray-500'
            }`}
          >
            <span className="font-medium">{step.title}</span>
            <span className="text-xs text-gray-400 mt-1 block max-w-[100px] leading-tight"> {/* Added max-w and leading-tight */}
              {step.description}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;


export enum NicheType {
  WOMEN_CLOTHING = 'ملابس نسائية',
  RESTAURANT = 'مطعم',
  CLINIC = 'عيادة',
  CAR_RENTAL = 'وكالة كراء سيارات',
  PHARMACY = 'صيدلية',
  FITNESS_CENTER = 'مركز لياقة بدنية',
  BEAUTY_SALON = 'صالون تجميل',
  TRAINING_CENTER = 'مركز تكوين',
}

export enum Step {
  NICHE_SELECTION = 1,
  SELLING_STRATEGY = 2,
  SENDPULSE_FLOW = 3,
  AI_AGENT_TRAINING = 4,
  WHITE_LABEL_OFFER = 5,
}

export enum FlowLevel {
  LEVEL_1_PROFESSIONAL_BOT = 'المستوى 1: الرد الآلي المحترف',
  LEVEL_2_AGENT_AI = 'المستوى 2: الوكيل الذكي',
  LEVEL_3_AUTOMATION_AGENT = 'المستوى 3: المدير التنفيذي VIP',
}

export interface SellingFeature {
  title: string;
  description: string;
}

export interface SendPulseFlowElement {
  id: string; // Unique ID for the element within a flow
  type: string; // e.g., 'Start', 'Message', 'UserInput', 'API IA', 'Filter', 'Action', 'Objectif', 'Suspendre'
  label: string; // Short label for the element in the flow diagram
  description: string; // Detailed description of what this element does
  detail?: string; // Additional context (e.g., the actual message text, variable name)
  saveToVariable?: string; // For UserInput
  validation?: string; // For UserInput
  condition?: string; // For Filter type (e.g., "Phone is valid")
  ifTrue?: string; // For Filter type, description for true branch
  ifFalse?: string; // For Filter type, description for false branch
  next?: string; // ID of the next element, for linear flow representation
  indent?: number; // For visual indentation to show branching or logical grouping
}

export interface SendPulseFlowTemplate {
  id: string;
  name: string;
  shortDescription: string;
  elements: SendPulseFlowElement[];
  screenshotUrl?: string; // New optional property for SendPulse flow screenshot
  level: FlowLevel; // Explicitly define the level of the flow
}

export interface NicheDetail {
  type: NicheType;
  description: string;
  sellingFeatures: SellingFeature[];
  aiContext: string;
  sendPulseFlowTemplates: SendPulseFlowTemplate[];
  marketingPitch: string; // New property for the marketing pitch in Algerian dialect
}

export interface PricingModel {
  installationFee: {
    amount: number;
    currency: string;
    description: string;
    valueProposition: string; // Added value proposition
  };
  monthlySubscription: {
    amount: number;
    currency: string;
    description: string;
    valueProposition: string; // Added value proposition
  };
}


import { NicheDetail, NicheType, PricingModel, SendPulseFlowTemplate, Step, FlowLevel } from './types'; // Import Step and FlowLevel enum for clarity

export const SENDPULSE_TERMS = {
  START: 'Start',
  MESSAGE: 'Message (رسالة)',
  FLUX: 'Flux (تدفق)',
  ACTION: 'Action (إجراء)',
  FILTER: 'Filter (فلتر)',
  SUSPENDRE: 'Suspendre (تعليق)',
  API_IA: 'API IA (واجهة برمجة تطبيقات الذكاء الاصطناعي)',
  OBJECTIF: 'Objectif (هدف)',
  USER_INPUT: 'User Input (إدخال المستخدم)',
  PHONE_NUMBER: 'رقم الهاتف',
  WILAYA: 'الولاية',
  PRODUCT_SIZE: 'المقاس/المنتج',
  SERVICE_TYPE: 'نوع الخدمة/المنتج',
  DATE_TIME: 'التاريخ/الوقت',
};

const womenClothingFlows: SendPulseFlowTemplate[] = [
  // Level 1 Flows
  {
    id: 'wc_level1_welcome_catalog',
    name: 'المستوى 1: ترحيب وعرض الكتالوج',
    shortDescription: 'يرحب بالزبونة ويعرض أقسام الكتالوج الرئيسية مع خيارات تصفح بسيطة.',
    elements: [
      { id: 'start_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول للزبون (مثلاً: عند زيارة صفحة المنتج).` },
      { id: 'msg_wc_welcome', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة ترحيب', description: 'أهلاً بكِ في عالم الأناقة! اكتشفي أحدث مجموعاتنا. هل تبحثين عن فساتين سهرة، ملابس يومية، أم عبايات؟', detail: 'رسالة ترحيبية جذابة مع خيارات سريعة.' },
      { id: 'susp_wc_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: 'انتظر 1 ثانية لضمان ظهور الرسالة كاملة.', detail: 'مدة: 1 ثانية' },
      { id: 'input_wc_choice', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار القسم', description: 'الرجاء اختيار القسم الذي يهمكِ.', detail: 'حفظ في متغير: category_choice', saveToVariable: 'category_choice' },
      { id: 'filter_wc_choice', type: SENDPULSE_TERMS.FILTER, label: 'فلتر اختيار القسم', description: 'توجيه الزبونة بناءً على اختيارها.', condition: 'category_choice Contains "فساتين سهرة"' },
      { id: 'msg_wc_sare_gallery', type: SENDPULSE_TERMS.MESSAGE, label: 'معرض فساتين سهرة', description: 'إليكِ بعض فساتين السهرة الأنيقة! هل يناسبكِ أي منها؟', detail: 'عرض Gallery لفساتين السهرة.', indent: 1 },
      { id: 'obj_wc_browse', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تصفح الكتالوج', description: 'الزبونة تتصفح المنتجات.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/EBF8FF/2B6CB0?text=WC_Level1_Catalog',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'wc_level1_faq_promo',
    name: 'المستوى 1: أسئلة متكررة وعرض ترويجي',
    shortDescription: 'يقدم إجابات عن الأسئلة الشائعة وعرضاً ترويجياً سريعاً لجذب الزبائن الجدد.',
    elements: [
      { id: 'start_1_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (مثلاً: عند سؤال "عروض" أو "توصيل").` },
      { id: 'msg_wc_faq_menu', type: SENDPULSE_TERMS.MESSAGE, label: 'قائمة الأسئلة الشائعة', description: 'أهلاً بكِ! هل لديكِ سؤال حول (التوصيل، المقاسات، سياسة الإرجاع)؟ أو هل تودين رؤية عرضنا الخاص؟', detail: 'خيارات FAQ وعرض ترويجي.' },
      { id: 'susp_wc_1_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_wc_faq_choice', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار السؤال/العرض', description: 'الرجاء الاختيار.', detail: 'حفظ في متغير: faq_or_promo', saveToVariable: 'faq_or_promo' },
      { id: 'filter_wc_promo', type: SENDPULSE_TERMS.FILTER, label: 'فلتر اختيار العرض', description: 'توجيه الزبونة نحو العرض الترويجي.', condition: 'faq_or_promo Contains "عرض خاص"' },
      { id: 'msg_wc_promo_offer', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة العرض الترويجي', description: 'عرضنا اليوم: توصيل مجاني لكل الطلبات فوق 10,000 دج! اغتنمي الفرصة الآن! 🎁', detail: 'عرض ترويجي جذاب.', indent: 1 },
      { id: 'msg_wc_faq_delivery', type: SENDPULSE_TERMS.MESSAGE, label: 'إجابة التوصيل', description: 'التوصيل متوفر لجميع الولايات. السعر حسب الولاية ويظهر عند إتمام الطلب.', detail: 'إجابة سؤال التوصيل.', indent: 1 },
      { id: 'obj_wc_promo_interest', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: اهتمام بالعرض', description: 'الزبونة أبدت اهتماماً بالعرض الترويجي.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E0F7FA/00BCD4?text=WC_Level1_FAQ_Promo',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'wc_level1_size_guide',
    name: 'المستوى 1: دليل المقاسات',
    shortDescription: 'يرشد الزبونة لاختيار المقاس الصحيح من خلال دليل مقاسات بسيط.',
    elements: [
      { id: 'start_1_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند سؤال عن "مقاسات" أو "Size Guide").` },
      { id: 'msg_wc_size_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة دليل المقاسات', description: 'أهلاً بكِ! لمساعدتكِ في اختيار المقاس المثالي، يرجى تزويدنا ببعض تفاصيل مقاساتكِ.', detail: 'مقدمة ودليل المقاسات.' },
      { id: 'susp_wc_1_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_wc_size_chart', type: SENDPULSE_TERMS.MESSAGE, label: 'عرض جدول المقاسات', description: 'إليكِ جدول مقاساتنا العامة (عرض صورة لجدول المقاسات). هل تحتاجين مساعدة إضافية؟', detail: 'صورة لجدول المقاسات مع خيارات.' },
      { id: 'obj_wc_size_consulted', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: استشارة مقاسات', description: 'الزبونة استشارت دليل المقاسات.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/B3E5FC/0277BD?text=WC_Level1_Size_Guide',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  // Level 2 Flows
  {
    id: 'wc_level2_ai_recommendation',
    name: 'المستوى 2: توصيات AI ذكية',
    shortDescription: 'يستخدم الذكاء الاصطناعي لفهم تفضيلات الزبونة وتقديم توصيات مخصصة للمنتجات.',
    elements: [
      { id: 'start_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول للزبون (مثلاً: بعد تصفح الكتالوج).` },
      { id: 'msg_wc_prompt_ai', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب معلومات للـ AI', description: 'ما هو ستايل الملابس الذي تفضلينه؟ أو ما هي المناسبة التي تبحثين عنها؟ (مثال: فستان سهرة للمناسبة، ملابس عملية يومية، عباية للمناسبات الخاصة)', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_wc_product_interest', type: SENDPULSE_TERMS.USER_INPUT, label: 'استفسار عن المنتج', description: 'الزبونة تصف اهتمامها.', detail: 'حفظ في متغير: product_interest', saveToVariable: 'product_interest' },
      { id: 'api_wc_ai_recommend', type: SENDPULSE_TERMS.API_IA, label: 'API AI: توصيات ذكية', description: `إرسال اهتمام الزبونة للـ AI لتقديم توصيات منتجات مطابقة أو إجابات مفصلة بناءً على الـ 'Context'.`, detail: 'مدخلات: {product_interest}، مخرجات: {ai_recommendation}' },
      { id: 'msg_wc_ai_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة AI بالتوصيات', description: 'حسب اهتمامكِ، نقترح عليكِ {ai_recommendation}. هل يناسبكِ هذا؟', detail: 'عرض رد الـ AI مع اقتراح Upselling.' },
      { id: 'filter_wc_ai_confirm', type: SENDPULSE_TERMS.FILTER, label: 'فلتر تأكيد اهتمام AI', description: 'هل الزبونة مهتمة بتوصية AI؟', condition: 'الزبونة تؤكد الاهتمام؟', ifTrue: 'مهتمة', ifFalse: 'غير مهتمة' },
      { id: 'msg_wc_ai_upsell', type: SENDPULSE_TERMS.MESSAGE, label: 'عرض Upselling', description: 'ممتاز! قد يعجبكِ أيضاً هذا الإكسسوار {upsell_item} لإكمال إطلالتكِ!', detail: 'عرض منتج إضافي.', indent: 1 },
      { id: 'obj_wc_ai_engaged', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تفاعل مع AI', description: 'الزبونة تتفاعل مع توصيات الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/B3E5FC/0277BD?text=WC_Level2_AI_Recommendation',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'wc_level2_abandoned_cart_ai',
    name: 'المستوى 2: متابعة عربة التسوق المهجورة (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لمتابعة الزبائن الذين تركوا منتجات في عربة التسوق وتقديم محفزات أو مساعدة.',
    elements: [
      { id: 'start_2_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند ترك عربة التسوق).` },
      { id: 'msg_wc_abandoned_cart', type: SENDPULSE_TERMS.MESSAGE, label: 'تذكير بالعربة', description: 'أهلاً {name}! لاحظنا أنكِ تركتِ بعض المنتجات الرائعة في سلة التسوق. هل تحتاجين مساعدة لإتمام طلبكِ؟', detail: 'تذكير ودود بالعربة.' },
      { id: 'susp_wc_2_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: 'انتظر 30 دقيقة.' },
      { id: 'api_wc_ai_cart_assist', type: SENDPULSE_TERMS.API_IA, label: 'API AI: مساعدة عربة التسوق', description: `الـ AI يقدم مساعدة بناءً على محتوى العربة أو أسئلة الزبونة.`, detail: 'مدخلات: {cart_items}، مخرجات: {ai_cart_help}' },
      { id: 'msg_wc_ai_cart_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI حول العربة', description: '{ai_cart_help}. هل يمكنني الإجابة على أي أسئلة أخرى؟', detail: 'عرض رد الـ AI مع خيارات.' },
      { id: 'filter_wc_ai_offer_discount', type: SENDPULSE_TERMS.FILTER, label: 'فلتر تقديم خصم AI', description: 'إذا لم تستجب الزبونة، هل الـ AI يقترح خصم؟', condition: 'الزبونة لم تتفاعل بعد الرد الأول؟' },
      { id: 'msg_wc_ai_discount', type: SENDPULSE_TERMS.MESSAGE, label: 'عرض خصم AI', description: 'لأنكِ زبونة مميزة، نقدم لكِ خصم 10% على مشترياتكِ! استخدمي كود: SAVE10', detail: 'عرض خصم مشجع.', indent: 1 },
      { id: 'obj_wc_cart_recovered_ai', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: استرجاع عربة AI', description: 'استرجاع عربة تسوق مهجورة بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/F0F8FF/1E90FF?text=WC_Level2_Abandoned_Cart_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'wc_level2_loyalty_program_ai',
    name: 'المستوى 2: برنامج الولاء و AI مخصص',
    shortDescription: 'يقوم بتسجيل الزبائن في برنامج الولاء وتقديم عروض مخصصة بناءً على سجل مشترياتهم باستخدام AI.',
    elements: [
      { id: 'start_2_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد الشراء الثاني أو سؤال عن الولاء).` },
      { id: 'msg_wc_loyalty_invite', type: SENDPULSE_TERMS.MESSAGE, label: 'دعوة لبرنامج الولاء', description: 'مرحباً {name}! شكراً لولائكِ. هل تودين الانضمام لبرنامجنا الخاص للولاء والحصول على عروض حصرية؟', detail: 'دعوة للانضمام لبرنامج الولاء.' },
      { id: 'input_wc_loyalty_consent', type: SENDPULSE_TERMS.USER_INPUT, label: 'موافقة على الولاء', description: 'الرجاء الإجابة بنعم أو لا.', detail: 'حفظ في متغير: loyalty_consent', saveToVariable: 'loyalty_consent' },
      { id: 'filter_wc_loyalty_consent', type: SENDPULSE_TERMS.FILTER, label: 'فلتر موافقة الولاء', description: 'إذا وافقت الزبونة، قم بتسجيلها.', condition: 'loyalty_consent Contains "نعم"' },
      { id: 'action_wc_add_loyalty_tag', type: SENDPULSE_TERMS.ACTION, label: 'إضافة علامة ولاء', description: 'إضافة علامة "عضو_ولاء" للزبونة في CRM.', detail: 'إضافة Tag في SendPulse.', indent: 1 },
      { id: 'api_wc_ai_loyalty_offer', type: SENDPULSE_TERMS.API_IA, label: 'API AI: عروض ولاء مخصصة', description: `الـ AI يقدم عرضاً مخصصاً بناءً على سجل مشتريات الزبونة.`, detail: 'مدخلات: {purchase_history}، مخرجات: {ai_loyalty_offer}', indent: 1 },
      { id: 'msg_wc_ai_loyalty_response', type: SENDPULSE_TERMS.MESSAGE, label: 'عرض الولاء من AI', description: 'بصفتكِ عضوة وفية، نقدم لكِ {ai_loyalty_offer}. استمتعي بجمالك!', detail: 'عرض مخصص من AI.', indent: 1 },
      { id: 'obj_wc_loyalty_enrollment', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تسجيل ولاء AI', description: 'الزبونة انضمت لبرنامج الولاء وتلقت عرضاً من AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/ADD8E6/6A5ACD?text=WC_Level2_Loyalty_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  // Level 3 Flows
  {
    id: 'wc_level3_order_closing',
    name: 'المستوى 3: إغلاق الطلب وتأكيد الشحن',
    shortDescription: 'مسار كامل لإغلاق عملية البيع، جمع بيانات الشحن، وتحديث نظام الـ CRM تلقائياً.',
    elements: [
      { id: 'start_3', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول للزبون (مثلاً: بعد تأكيد منتج من AI).` },
      { id: 'msg_wc_confirm_details', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب تفاصيل الشحن', description: 'رائع! لإتمام طلبكِ، نحتاج بعض التفاصيل: ما هو المقاس واللون المطلوب؟', detail: 'طلب تفاصيل المنتج.' },
      { id: 'input_wc_product_size', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع المقاس/اللون', description: 'الرجاء إدخال المقاس واللون (مثال: M أزرق).', detail: 'حفظ في متغير: product_size', saveToVariable: 'product_size' },
      { id: 'input_wc_phone', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع رقم الهاتف', description: 'وما هو رقم هاتفكِ لتأكيد الطلب؟', detail: 'حفظ في متغير: phone_number', saveToVariable: 'phone_number', validation: 'رقم هاتف' },
      { id: 'input_wc_wilaya', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع الولاية', description: 'وأخيراً، الولاية التي تسكنين فيها من فضلك؟', detail: 'حفظ في متغير: wilaya', saveToVariable: 'wilaya' },
      { id: 'action_wc_save_order', type: SENDPULSE_TERMS.ACTION, label: 'حفظ الطلب في CRM', description: 'حفظ (المنتج، المقاس، اللون، الهاتف، الولاية) كطلب جديد في CRM.', detail: 'إضافة لجمهور SendPulse مع تفاصيل الطلب.' },
      { id: 'action_wc_notify_admin', type: SENDPULSE_TERMS.ACTION, label: 'إرسال إشعار للإدارة', description: 'إرسال إشعار لفريق المبيعات بوجود طلب جديد.', detail: 'إشعار على البريد الإلكتروني/SMS.' },
      { id: 'msg_wc_order_success', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة تأكيد الطلب', description: 'مبروك! تم تسجيل طلبك بنجاح. سيتواصل معكِ فريقنا لتأكيد الشحن.', detail: 'رسالة تأكيد نهائية.' },
      { id: 'obj_wc_order_complete', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: طلب مكتمل', description: 'وصول الزبون إلى هذا الهدف يعني إتمام عملية الشراء بنجاح.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/C8E6C9/2E7D32?text=WC_Level3_Order_Closing',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'wc_level3_post_purchase_feedback',
    name: 'المستوى 3: جمع ملاحظات ما بعد الشراء',
    shortDescription: 'تدفق آلي لجمع ملاحظات الزبائن بعد إتمام الشراء لتحسين الخدمات والمنتجات.',
    elements: [
      { id: 'start_3_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد يومين من استلام الطلب).` },
      { id: 'msg_wc_feedback_request', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب الملاحظات', description: 'أهلاً {name}! نتمنى أن تكوني راضية عن مشترياتكِ الأخيرة. هل يمكنكِ تزويدنا بملاحظاتكِ حول تجربتكِ؟', detail: 'طلب ملاحظات الزبونة.' },
      { id: 'susp_wc_3_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: 'انتظر 1 ثانية.' },
      { id: 'input_wc_rating', type: SENDPULSE_TERMS.USER_INPUT, label: 'تقييم الخدمة/المنتج', description: 'من 1 إلى 5، كم تقيمين تجربتكِ معنا؟', detail: 'حفظ في متغير: service_rating', saveToVariable: 'service_rating', validation: 'رقم' },
      { id: 'input_wc_comments', type: SENDPULSE_TERMS.USER_INPUT, label: 'ملاحظات إضافية', description: 'هل لديكِ أي ملاحظات أخرى تودين إضافتها؟', detail: 'حفظ في متغير: feedback_comments', saveToVariable: 'feedback_comments' },
      { id: 'action_wc_save_feedback', type: SENDPULSE_TERMS.ACTION, label: 'حفظ الملاحظات في CRM', description: 'حفظ (التقييم، الملاحظات) في CRM للمراجعة.', detail: 'إضافة لـ CRM وتصنيف الزبونة.' },
      { id: 'msg_wc_thank_feedback', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة شكر', description: 'شكراً جزيلاً لملاحظاتكِ القيمة! رأيكِ يهمنا لمواصلة تحسين خدماتنا.', detail: 'رسالة شكر نهائية.' },
      { id: 'obj_wc_feedback_collected', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: ملاحظات تم جمعها', description: 'جمع ملاحظات الزبائن بنجاح.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/D1C4E9/4527A0?text=WC_Level3_Feedback',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'wc_level3_vip_personalized_styling',
    name: 'المستوى 3: استشارة أزياء شخصية (VIP)',
    shortDescription: 'يقدم استشارة أزياء شخصية للزبائن المميزين ويساعدهم في بناء إطلالة كاملة.',
    elements: [
      { id: 'start_3_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (دعوة لعملاء VIP أو طلب استشارة).` },
      { id: 'msg_wc_vip_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'ترحيب VIP', description: 'أهلاً بكِ في خدمة استشارة الأزياء الشخصية VIP! ما هي المناسبة أو الستايل الذي تبحثين عنه اليوم؟', detail: 'ترحيب VIP وطلب تفضيلات.' },
      { id: 'input_wc_vip_style_pref', type: SENDPULSE_TERMS.USER_INPUT, label: 'تفضيلات الأسلوب', description: 'الزبونة تصف المناسبة وتفضيلاتها.', detail: 'حفظ في متغير: vip_style_preference', saveToVariable: 'vip_style_preference' },
      { id: 'api_wc_ai_vip_style', type: SENDPULSE_TERMS.API_IA, label: 'API AI: تنسيق إطلالة VIP', description: `الـ AI يقدم اقتراحات لإطلالة كاملة بناءً على {vip_style_preference} وسجل مشتريات الزبونة.`, detail: 'مدخلات: {vip_style_preference}, {purchase_history}، مخرجات: {ai_vip_outfit}' },
      { id: 'msg_wc_ai_vip_outfit', type: SENDPULSE_TERMS.MESSAGE, label: 'اقتراح إطلالة من AI', description: 'بناءً على طلبكِ، نقترح عليكِ هذه الإطلالة الأنيقة: {ai_vip_outfit}. هل تودين حجز موعد مع منسقة أزياء؟', detail: 'عرض إطلالة كاملة.' },
      { id: 'action_wc_notify_stylist', type: SENDPULSE_TERMS.ACTION, label: 'إشعار منسقة الأزياء', description: 'إرسال إشعار لمنسقة الأزياء بوجود طلب استشارة VIP.', detail: 'إشعار داخلي.' },
      { id: 'obj_wc_vip_consultation', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: استشارة VIP', description: 'الزبونة حصلت على استشارة أزياء شخصية.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/F0F8FF/4169E1?text=WC_Level3_VIP_Styling',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
];

const restaurantFlows: SendPulseFlowTemplate[] = [
  // Level 1 Flows
  {
    id: 'rest_level1_welcome_menu',
    name: 'المستوى 1: ترحيب وقائمة الطعام',
    shortDescription: 'يرحب بالزبون ويعرض قائمة الطعام الرئيسية مع خيارات توصيل/حجز بسيطة.',
    elements: [
      { id: 'start_rest_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند بدء محادثة مع المطعم.` },
      { id: 'msg_rest_welcome', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة ترحيب', description: 'أهلاً بك في مطعمنا! تفضل قائمة الطعام 🍽️. هل تود طلب توصيل أو حجز طاولة؟', detail: 'ترحيب وخيارات سريعة.' },
      { id: 'susp_rest_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_rest_choice', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار الخدمة', description: 'الرجاء اختيار (توصيل/حجز).', detail: 'حفظ في متغير: service_choice', saveToVariable: 'service_choice' },
      { id: 'filter_rest_choice', type: SENDPULSE_TERMS.FILTER, label: 'فلتر اختيار الخدمة', description: 'التفريق بين طلب التوصيل وحجز الطاولة.', condition: 'service_choice Contains "توصيل"' },
      { id: 'msg_rest_delivery_info', type: SENDPULSE_TERMS.MESSAGE, label: 'معلومات التوصيل', description: 'للتوصيل، يرجى تزويدنا بعنوانك ورقم الهاتف.', detail: 'طلب معلومات التوصيل.', indent: 1 },
      { id: 'obj_rest_lead', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: عميل محتمل بسيط', description: 'جمع اهتمام الزبون.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFF3E0/FFB300?text=REST_Level1_Welcome_Menu',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'rest_level1_hours_location',
    name: 'المستوى 1: ساعات العمل والموقع',
    shortDescription: 'يوفر معلومات سريعة عن ساعات عمل المطعم وموقعه على الخريطة.',
    elements: [
      { id: 'start_rest_1_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "موقع" أو "ساعات عمل".` },
      { id: 'msg_rest_hours', type: SENDPULSE_TERMS.MESSAGE, label: 'ساعات العمل', description: 'نحن نرحب بكم يومياً من الساعة 10 صباحاً حتى منتصف الليل.', detail: 'معلومات ساعات العمل.' },
      { id: 'susp_rest_1_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_rest_location', type: SENDPULSE_TERMS.MESSAGE, label: 'موقع المطعم', description: 'تجدنا في قلب المدينة: شارع الاستقلال، عمارة رقم 5. إليك رابط على الخريطة: [Google Maps Link]', detail: 'رابط لموقع المطعم.' },
      { id: 'obj_rest_info_provided', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات مقدمة', description: 'تقديم معلومات أساسية للزبون.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFFDE7/FF8F00?text=REST_Level1_Hours_Location',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'rest_level1_special_offers',
    name: 'المستوى 1: عروض خاصة',
    shortDescription: 'يعرض العروض اليومية أو الأسبوعية الخاصة بالمطعم لجذب الزبائن.',
    elements: [
      { id: 'start_rest_1_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند سؤال عن "عروض" أو "جديد").` },
      { id: 'msg_rest_offers_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة العروض', description: 'لا تفوت عروضنا الخاصة لهذا الأسبوع! إليك آخر العروض:', detail: 'مقدمة للعروض.' },
      { id: 'susp_rest_1_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_rest_offers_gallery', type: SENDPULSE_TERMS.MESSAGE, label: 'معرض العروض', description: 'عرض Gallery لـ 2-3 عروض مع تفاصيل وأزرار للطلب.', detail: 'عرض Gallery للعروض الخاصة.' },
      { id: 'obj_rest_offers_viewed', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: مشاهدة العروض', description: 'الزبون شاهد العروض الخاصة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFECB3/FFA000?text=REST_Level1_Special_Offers',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  // Level 2 Flows
  {
    id: 'rest_level2_ai_suggestions_custom_order',
    name: 'المستوى 2: اقتراحات AI وطلبات مخصصة',
    shortDescription: 'يستخدم الذكاء الاصطناعي لاقتراح أطباق بناءً على تفضيلات الزبون وتلقي الطلبات المخصصة.',
    elements: [
      { id: 'start_rest_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند طلب توصية أو طلب مخصص.` },
      { id: 'msg_rest_ai_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب تفضيلات الطعام', description: 'هل تبحث عن طبق معين، أو تفضل اقتراحاً من عندنا؟ (مثال: طبق خفيف، وجبة عائلية، طبق جزائري تقليدي)', detail: 'طلب لتوجيه AI.' },
      { id: 'input_rest_food_pref', type: SENDPULSE_TERMS.USER_INPUT, label: 'تفضيلات الزبون', description: 'الزبون يصف تفضيلاته.', detail: 'حفظ في متغير: food_preference', saveToVariable: 'food_preference' },
      { id: 'api_rest_ai_recommend', type: SENDPULSE_TERMS.API_IA, label: 'API AI: توصيات أطباق', description: 'إرسال تفضيلات الزبون للـ AI لاقتراح أطباق من قائمة المطعم.', detail: 'مدخلات: {food_preference}، مخرجات: {ai_dish_recommendation}' },
      { id: 'msg_rest_ai_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI باقتراح الطبق', description: 'بناءً على تفضيلاتك، نقترح عليك {ai_dish_recommendation}. ما رأيك؟', detail: 'عرض اقتراح AI.' },
      { id: 'filter_rest_order_confirm', type: SENDPULSE_TERMS.FILTER, label: 'فلتر تأكيد الطلب', description: 'هل الزبون يرغب في الطلب؟', condition: 'الزبون يوافق على الطلب؟' },
      { id: 'input_rest_custom_order', type: SENDPULSE_TERMS.USER_INPUT, label: 'تفاصيل الطلب المخصص', description: 'لإتمام الطلب، هل هناك أي ملاحظات خاصة (مثلاً: بدون توابل)؟', detail: 'حفظ في متغير: custom_order_notes', saveToVariable: 'custom_order_notes', indent: 1 },
      { id: 'obj_rest_ai_engaged', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: طلب بمساعدة AI', description: 'الزبون يطلب بناءً على توصية AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFE0B2/EF6C00?text=REST_Level2_AI_Suggestions_Custom_Order',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'rest_level2_allergen_info_ai',
    name: 'المستوى 2: معلومات الحساسية الغذائية (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي للإجابة على استفسارات الزبائن حول مسببات الحساسية في الأطباق واقتراح بدائل.',
    elements: [
      { id: 'start_rest_2_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن حساسية طعام.` },
      { id: 'msg_rest_allergen_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب معلومات حساسية', description: 'ما هو نوع الحساسية الغذائية لديك؟ (مثال: جلوتين، مكسرات، حليب).', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_rest_allergen', type: SENDPULSE_TERMS.USER_INPUT, label: 'معلومات الحساسية', description: 'الزبون يصف حساسيته.', detail: 'حفظ في متغير: allergen_type', saveToVariable: 'allergen_type' },
      { id: 'api_rest_ai_allergen', type: SENDPULSE_TERMS.API_IA, label: 'API AI: معلومات الحساسية/البدائل', description: 'الـ AI يقدم معلومات حول الأطباق التي تحتوي على {allergen_type} ويقترح بدائل آمنة.', detail: 'مدخلات: {allergen_type}، مخرجات: {ai_allergen_info}' },
      { id: 'msg_rest_ai_allergen_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI حول الحساسية', description: '{ai_allergen_info}. هل لديك أسئلة أخرى حول قائمة الطعام؟', detail: 'عرض رد الـ AI.' },
      { id: 'obj_rest_allergen_info', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات حساسية AI', description: 'تقديم معلومات حول الحساسية الغذائية بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFECB3/FFB300?text=REST_Level2_Allergen_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'rest_level2_table_booking_ai',
    name: 'المستوى 2: حجز طاولة بمساعدة AI',
    shortDescription: 'يستخدم الذكاء الاصطناعي لاقتراح أوقات حجز مناسبة بناءً على توفر الطاولات وعدد الأشخاص.',
    elements: [
      { id: 'start_rest_2_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند طلب "حجز طاولة".` },
      { id: 'msg_rest_booking_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب تفضيلات الحجز', description: 'كم عدد الأشخاص؟ وفي أي تاريخ ووقت تفضلون الحجز؟ (مثال: 4 أشخاص، 2024-07-10، 8 مساءً).', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_rest_booking_pref', type: SENDPULSE_TERMS.USER_INPUT, label: 'تفضيلات الحجز', description: 'الزبون يصف تفضيلات الحجز.', detail: 'حفظ في متغير: booking_preferences', saveToVariable: 'booking_preferences' },
      { id: 'api_rest_ai_booking_match', type: SENDPULSE_TERMS.API_IA, label: 'API AI: اقتراح موعد حجز', description: `الـ AI يقترح موعداً مناسباً بناءً على {booking_preferences} وتوفر الطاولات.`, detail: 'مدخلات: {booking_preferences}، مخرجات: {ai_suggested_time}' },
      { id: 'msg_rest_ai_booking_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بموعد الحجز', description: 'يتوفر لدينا حجز لـ {number_of_guests} أشخاص في {ai_suggested_time}. هل يناسبكم؟', detail: 'عرض موعد الحجز المقترح.' },
      { id: 'obj_rest_ai_booking_suggested', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: موعد حجز مقترح AI', description: 'تقديم اقتراح لموعد حجز بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFDDC1/FF9800?text=REST_Level2_Table_Booking_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  // Level 3 Flows
  {
    id: 'rest_level3_full_order_booking',
    name: 'المستوى 3: إتمام الطلب والحجز',
    shortDescription: 'مسار كامل لجمع تفاصيل التوصيل/الحجز، تأكيدها، وتحديث CRM/نظام الحجوزات.',
    elements: [
      { id: 'start_rest_3', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد قرار التوصيل/الحجز).` },
      { id: 'input_rest_name', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع الاسم', description: 'الرجاء تزويدنا باسمك الكامل.', detail: 'حفظ في متغير: customer_name', saveToVariable: 'customer_name' },
      { id: 'input_rest_phone', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع رقم الهاتف', description: 'ورقم هاتفك من فضلك لتأكيد الطلب/الحجز؟', detail: 'حفظ في متغير: phone_number', saveToVariable: 'phone_number', validation: 'رقم هاتف' },
      { id: 'filter_rest_service_type', type: SENDPULSE_TERMS.FILTER, label: 'فلتر نوع الخدمة', description: 'هل هو توصيل أم حجز؟', condition: 'service_choice Contains "توصيل"' },
      // Delivery Branch
      { id: 'input_rest_address', type: SENDPULSE_TERMS.USER_INPUT, label: 'عنوان التوصيل', description: 'الرجاء إدخال عنوان التوصيل كاملاً والولاية.', detail: 'حفظ في متغير: delivery_address, wilaya', saveToVariable: 'delivery_info', indent: 1 },
      { id: 'action_rest_create_delivery', type: SENDPULSE_TERMS.ACTION, label: 'إنشاء طلب توصيل', description: 'حفظ تفاصيل الطلب والتوصيل في CRM.', detail: 'إضافة لـ CRM و إشعار فريق التوصيل.', indent: 1 },
      { id: 'msg_rest_delivery_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد التوصيل', description: 'شكراً {customer_name}! طلبك في طريقه إليك. سيتم الاتصال بك على {phone_number} لتأكيد التفاصيل.', detail: 'رسالة تأكيد نهائية للتوصيل.', indent: 1 },
      { id: 'obj_rest_delivery_complete', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: طلب توصيل مكتمل', description: 'إتمام طلب توصيل.' },
      // Booking Branch
      { id: 'input_rest_booking_details', type: SENDPULSE_TERMS.USER_INPUT, label: 'تفاصيل الحجز', description: 'لأي تاريخ ووقت وكم عدد الأشخاص؟', detail: 'حفظ في متغير: booking_date, booking_time, guests', saveToVariable: 'booking_details', indent: 1 },
      { id: 'action_rest_create_booking', type: SENDPULSE_TERMS.ACTION, label: 'إنشاء حجز طاولة', description: 'حفظ تفاصيل الحجز في نظام الحجوزات.', detail: 'إضافة لـ CRM و إشعار المطعم.', indent: 1 },
      { id: 'msg_rest_booking_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد الحجز', description: 'تم تأكيد حجزك {customer_name} ليوم {booking_date} على الساعة {booking_time}! ننتظر قدومك.', detail: 'رسالة تأكيد نهائية للحجز.', indent: 1 },
      { id: 'obj_rest_booking_complete', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: حجز طاولة مكتمل', description: 'إتمام حجز طاولة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/DCEDC8/689F38?text=REST_Level3_Full_Order_Booking',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'rest_level3_loyalty_program_enrollment',
    name: 'المستوى 3: تسجيل في برنامج الولاء',
    shortDescription: 'يسجل الزبائن تلقائياً في برنامج الولاء الخاص بالمطعم ويشرح لهم المزايا.',
    elements: [
      { id: 'start_rest_3_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد أول طلب أو بعد طلب معلومات الولاء).` },
      { id: 'msg_rest_loyalty_invite', type: SENDPULSE_TERMS.MESSAGE, label: 'دعوة لبرنامج الولاء', description: 'شكراً لكونك زبوناً وفياً! هل ترغب في الانضمام إلى برنامج الولاء الخاص بنا والتمتع بخصومات حصرية؟', detail: 'دعوة للانضمام.' },
      { id: 'susp_rest_3_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'filter_rest_loyalty_interest', type: SENDPULSE_TERMS.FILTER, label: 'فلتر اهتمام بالولاء', description: 'هل الزبون مهتم ببرنامج الولاء؟', condition: 'الزبون يوافق؟' },
      { id: 'action_rest_enroll_loyalty', type: SENDPULSE_TERMS.ACTION, label: 'تسجيل في برنامج الولاء', description: 'إضافة علامة "عضو ولاء" للزبون في CRM.', detail: 'إضافة لـ CRM.', indent: 1 },
      { id: 'msg_rest_loyalty_benefits', type: SENDPULSE_TERMS.MESSAGE, label: 'شرح مزايا الولاء', description: 'تهانينا! أنت الآن عضو في برنامج الولاء. ستجمع نقاطاً مع كل طلب، ويمكنك استبدالها بخصومات أو أطباق مجانية!', detail: 'شرح المزايا.', indent: 1 },
      { id: 'msg_rest_loyalty_no_interest', type: SENDPULSE_TERMS.MESSAGE, label: 'لا اهتمام بالولاء', description: 'لا مشكلة، نأمل أن تستمتع بأطباقنا في كل الأحوال!', detail: 'رسالة بسيطة.', indent: 1 },
      { id: 'obj_rest_loyalty_enrolled', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تسجيل ولاء', description: 'تسجيل الزبون في برنامج الولاء.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E8F5E9/4CAF50?text=REST_Level3_Loyalty_Program',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'rest_level3_vip_event_booking',
    name: 'المستوى 3: حجز فعاليات VIP',
    shortDescription: 'يدير حجوزات الفعاليات الخاصة أو الطاولات لكبار الشخصيات (VIP) مع تأكيد شخصي.',
    elements: [
      { id: 'start_rest_3_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (دعوة لعملاء VIP أو طلب حجز حدث).` },
      { id: 'msg_rest_vip_event_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة فعاليات VIP', description: 'أهلاً بك عميلنا المميز {name}! هل تود حجز طاولة في فعاليتنا الخاصة القادمة أو لديك طلب VIP؟', detail: 'ترحيب VIP وطلب حجز.' },
      { id: 'input_rest_vip_event_details', type: SENDPULSE_TERMS.USER_INPUT, label: 'تفاصيل حجز VIP', description: 'الرجاء تزويدنا بتفاصيل الحجز (التاريخ، عدد الأشخاص، أي طلبات خاصة).', detail: 'حفظ في متغير: vip_booking_details', saveToVariable: 'vip_booking_details' },
      { id: 'action_rest_notify_vip_manager', type: SENDPULSE_TERMS.ACTION, label: 'إشعار مدير VIP', description: 'إرسال إشعار لمدير العلاقات مع كبار الشخصيات بطلب حجز VIP.', detail: 'إشعار داخلي عاجل.' },
      { id: 'msg_rest_vip_event_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد حجز VIP', description: 'تم استلام طلب حجزك VIP يا {name}! سيتصل بك مديرنا لتأكيد التفاصيل النهائية.', detail: 'رسالة تأكيد وتوجيه للمدير.' },
      { id: 'obj_rest_vip_event_booked', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: حجز فعاليات VIP', description: 'العميل حجز فعالية VIP.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/C5E1A5/7CB342?text=REST_Level3_VIP_Event_Booking',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
];

const clinicFlows: SendPulseFlowTemplate[] = [
  // Level 1 Flows
  {
    id: 'clinic_level1_welcome_services',
    name: 'المستوى 1: ترحيب وعرض الخدمات',
    shortDescription: 'يرحب بالمرضى ويعرض التخصصات المتاحة في العيادة.',
    elements: [
      { id: 'start_clinic_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند بدء المحادثة أو طلب معلومات.` },
      { id: 'msg_clinic_welcome', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة ترحيب', description: 'أهلاً بك في عيادة راحة البال! كيف يمكنني مساعدتك اليوم؟', detail: 'ترحيب وخيارات خدمات.' },
      { id: 'susp_clinic_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_clinic_services', type: SENDPULSE_TERMS.MESSAGE, label: 'عرض الخدمات', description: 'لدينا تخصصات في: (أسنان، جلدية، عامة). ما هو التخصص الذي تحتاجه؟', detail: 'خيارات التخصصات.' },
      { id: 'input_clinic_specialty', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار التخصص', description: 'الرجاء اختيار التخصص المطلوب.', detail: 'حفظ في متغير: specialty', saveToVariable: 'specialty' },
      { id: 'obj_clinic_info_interest', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: اهتمام بالخدمة', description: 'الزبون أبدى اهتماما بخدمة معينة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E0F7FA/00BCD4?text=CLINIC_Level1_Welcome_Services',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'clinic_level1_general_info',
    name: 'المستوى 1: معلومات عامة وتواصل',
    shortDescription: 'يقدم معلومات عامة عن العيادة وطرق التواصل مع الاستقبال.',
    elements: [
      { id: 'start_clinic_1_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "معلومات" أو "اتصال".` },
      { id: 'msg_clinic_contact', type: SENDPULSE_TERMS.MESSAGE, label: 'معلومات الاتصال', description: 'للتواصل أو أي استفسار، يرجى الاتصال بنا على 021-XXX-XXXX أو زيارتنا في أوقات العمل.', detail: 'تفاصيل الاتصال بالعيادة.' },
      { id: 'susp_clinic_1_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_clinic_location', type: SENDPULSE_TERMS.MESSAGE, label: 'موقع العيادة', description: 'موقعنا: حي الأمل، عمارة الأطباء، الطابق الثاني. نرحب بكم!', detail: 'عنوان وموقع العيادة.' },
      { id: 'obj_clinic_contact_info', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات اتصال', description: 'تقديم معلومات الاتصال والموقع للمريض.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/B2EBF2/00ACC1?text=CLINIC_Level1_General_Info',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'clinic_level1_faq_simple',
    name: 'المستوى 1: أسئلة شائعة بسيطة',
    shortDescription: 'يجيب عن الأسئلة الشائعة حول أسعار الكشفية، مواعيد العمل، وإجراءات بسيطة.',
    elements: [
      { id: 'start_clinic_1_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "كشفية" أو "مواعيد".` },
      { id: 'msg_clinic_faq_menu', type: SENDPULSE_TERMS.MESSAGE, label: 'قائمة الأسئلة', description: 'كيف يمكنني مساعدتك؟ هل سؤالك عن (سعر الكشفية، مواعيد العمل، أقرب موعد)؟', detail: 'خيارات FAQ.' },
      { id: 'susp_clinic_1_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_clinic_faq_choice', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار السؤال', description: 'الرجاء اختيار السؤال.', detail: 'حفظ في متغير: faq_question', saveToVariable: 'faq_question' },
      { id: 'filter_clinic_fee', type: SENDPULSE_TERMS.FILTER, label: 'فلتر سعر الكشفية', description: 'إذا سأل عن سعر الكشفية.', condition: 'faq_question Contains "كشفية"' },
      { id: 'msg_clinic_fee_answer', type: SENDPULSE_TERMS.MESSAGE, label: 'إجابة الكشفية', description: 'سعر الكشفية لدينا هو 2000 دج.', detail: 'معلومات سعر الكشفية.', indent: 1 },
      { id: 'obj_clinic_faq_answered_simple', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: أسئلة مجاب عنها بسيطة', description: 'إجابة أسئلة شائعة بسيطة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/CCEFF7/00838F?text=CLINIC_Level1_FAQ_Simple',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  // Level 2 Flows
  {
    id: 'clinic_level2_ai_faq_smart_match',
    name: 'المستوى 2: AI للأسئلة الشائعة وتطابق المواعيد',
    shortDescription: 'يستخدم الذكاء الاصطناعي للإجابة على الأسئلة الشائعة ومطابقة أفضل موعد متاح بناءً على تفضيلات المريض.',
    elements: [
      { id: 'start_clinic_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن تخصص أو موعد.` },
      { id: 'msg_clinic_ai_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب استفسار/تفضيلات', description: 'للمساعدة بشكل أفضل، هل لديك سؤال معين أو تفضل تاريخاً ووقتاً محدداً لموعدك؟', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_clinic_query', type: SENDPULSE_TERMS.USER_INPUT, label: 'سؤال المريض/تفضيلات الموعد', description: 'الزبون يطرح سؤالاً أو يحدد تفضيلات موعده.', detail: 'حفظ في متغير: patient_query', saveToVariable: 'patient_query' },
      { id: 'api_clinic_ai_process', type: SENDPULSE_TERMS.API_IA, label: 'API AI: إجابة FAQ/تطابق الموعد', description: 'إرسال سؤال/تفضيلات المريض للـ AI للإجابة أو اقتراح موعد.', detail: 'مدخلات: {patient_query}، مخرجات: {ai_response}' },
      { id: 'msg_clinic_ai_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI', description: '{ai_response}. هل يناسبك هذا الموعد؟ أو هل لديك أسئلة أخرى؟', detail: 'عرض إجابة AI أو اقتراح موعد.' },
      { id: 'filter_clinic_confirm_ai', type: SENDPULSE_TERMS.FILTER, label: 'فلتر تأكيد AI', description: 'هل المريض يؤكد استجابة AI؟', condition: 'المريض يؤكد؟' },
      { id: 'obj_clinic_ai_engaged', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تفاعل مع AI', description: 'المريض يتفاعل مع الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/B2EBF2/00ACC1?text=CLINIC_Level2_AI_FAQ_Smart_Match',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'clinic_level2_symptom_pre_screening_ai',
    name: 'المستوى 2: فحص أولي للأعراض (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لطرح أسئلة أولية حول أعراض المريض وتوجيهه للتخصص المناسب (ليس للتشخيص).',
    elements: [
      { id: 'start_clinic_2_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "أعراض" أو "مشكلة صحية".` },
      { id: 'msg_clinic_symptom_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'سؤال عن الأعراض', description: 'أنا هنا للمساعدة! يرجى وصف أعراضك باختصار (مثلاً: ألم في الأسنان، طفح جلدي، صداع).', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_clinic_symptoms', type: SENDPULSE_TERMS.USER_INPUT, label: 'وصف الأعراض', description: 'المريض يصف أعراضه.', detail: 'حفظ في متغير: patient_symptoms', saveToVariable: 'patient_symptoms' },
      { id: 'api_clinic_ai_symptom', type: SENDPULSE_TERMS.API_IA, label: 'API AI: توجيه التخصص', description: `الـ AI يقترح التخصص المناسب بناءً على الأعراض مع تحذير بعدم التشخيص.`, detail: 'مدخلات: {patient_symptoms}، مخرجات: {ai_specialty_suggestion}' },
      { id: 'msg_clinic_ai_symptom_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بالتخصص', description: 'بناءً على وصفك، قد تحتاج لزيارة أخصائي {ai_specialty_suggestion}. تذكر، هذا ليس تشخيصاً. هل تود حجز موعد؟', detail: 'اقتراح تخصص مع تحذير.' },
      { id: 'obj_clinic_symptom_screened', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: فحص أعراض أولي', description: 'فحص أعراض المريض أوليًا بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/80DEEA/00838F?text=CLINIC_Level2_Symptom_Pre_Screening_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'clinic_level2_pre_appointment_check_ai',
    name: 'المستوى 2: فحص ما قبل الموعد (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لجمع معلومات إضافية من المريض قبل الموعد لتسريع عملية الاستشارة.',
    elements: [
      { id: 'start_clinic_2_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (قبل 24 ساعة من الموعد).` },
      { id: 'msg_clinic_pre_check_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة فحص ما قبل الموعد', description: 'مرحباً {name}! موعدك غداً. لنسهل زيارتك، هل يمكنك الإجابة عن بعض الأسئلة؟', detail: 'تذكير بالموعد وطلب معلومات.' },
      { id: 'input_clinic_med_history', type: SENDPULSE_TERMS.USER_INPUT, label: 'السجل الطبي المختصر', description: 'هل تعاني من أي أمراض مزمنة أو تتناول أدوية معينة؟', detail: 'حفظ في متغير: medical_history_brief', saveToVariable: 'medical_history_brief' },
      { id: 'input_clinic_allergies', type: SENDPULSE_TERMS.USER_INPUT, label: 'الحساسية', description: 'هل لديك أي حساسية تجاه أدوية معينة؟', detail: 'حفظ في متغير: allergies', saveToVariable: 'allergies' },
      { id: 'api_clinic_ai_pre_check_summary', type: SENDPULSE_TERMS.API_IA, label: 'API AI: تلخيص المعلومات', description: `الـ AI يلخص المعلومات التي تم جمعها ويرسلها للطبيب.`, detail: 'مدخلات: {medical_history_brief}, {allergies}، مخرجات: {ai_summary_for_doctor}' },
      { id: 'action_clinic_send_to_doctor', type: SENDPULSE_TERMS.ACTION, label: 'إرسال للطبيب', description: 'إرسال تلخيص الـ AI للطبيب المعني قبل الموعد.', detail: 'إشعار للطبيب.' },
      { id: 'msg_clinic_pre_check_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد الفحص الأولي', description: 'شكراً لك! معلوماتك قيمة وستساعد طبيبك في تقديم أفضل رعاية.', detail: 'رسالة شكر وتأكيد.' },
      { id: 'obj_clinic_pre_check_complete', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: فحص أولي مكتمل', description: 'المريض أكمل الفحص الأولي بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/B2DFDB/008577?text=CLINIC_Level2_Pre_Appointment_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  // Level 3 Flows
  {
    id: 'clinic_level3_full_appointment',
    name: 'المستوى 3: إتمام حجز الموعد',
    shortDescription: 'مسار كامل لحجز المواعيد، جمع بيانات المريض، وتحديث نظام العيادة تلقائياً.',
    elements: [
      { id: 'start_clinic_3', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد تأكيد الموعد).` },
      { id: 'input_clinic_name', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع اسم المريض', description: 'الرجاء إدخال اسمك الكامل.', detail: 'حفظ في متغير: patient_name', saveToVariable: 'patient_name' },
      { id: 'input_clinic_phone', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع رقم الهاتف', description: 'ورقم هاتفك لتأكيد الموعد؟', detail: 'حفظ في متغير: phone_number', saveToVariable: 'phone_number', validation: 'رقم هاتف' },
      { id: 'input_clinic_date_time', type: SENDPULSE_TERMS.USER_INPUT, label: 'تحديد التاريخ والوقت', description: 'وما هو التاريخ والوقت المناسبين لك بالضبط؟', detail: 'حفظ في متغير: appointment_date, appointment_time', saveToVariable: 'date_time' },
      { id: 'action_clinic_save_appointment', type: SENDPULSE_TERMS.ACTION, label: 'حفظ الموعد في CRM', description: 'حفظ (اسم المريض، الهاتف، التخصص، التاريخ، الوقت) كـ موعد جديد.', detail: 'إضافة لـ CRM و إشعار الاستقبال.' },
      { id: 'msg_clinic_confirmed', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة تأكيد الموعد', description: 'تم حجز موعدك بنجاح يا {patient_name} بتاريخ {appointment_date} الساعة {appointment_time}. سنرسل لك تذكيراً قريباً!', detail: 'تأكيد نهائي.' },
      { id: 'obj_clinic_appointment_booked', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: موعد محجوز', description: 'إتمام حجز موعد في العيادة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/CCEFF7/00838F?text=CLINIC_Level3_Full_Appointment',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'clinic_level3_insurance_info_collection',
    name: 'المستوى 3: جمع معلومات التأمين',
    shortDescription: 'يقوم بجمع تفاصيل تأمين المريض مسبقاً وتبسيط عملية التسجيل في العيادة.',
    elements: [
      { id: 'start_clinic_3_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد تأكيد الموعد وقبل زيارة العيادة).` },
      { id: 'msg_clinic_insurance_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب معلومات التأمين', description: 'لتبسيط زيارتك، هل يمكنك تزويدنا بمعلومات التأمين الصحي الخاص بك؟ (مثال: شركة التأمين، رقم البوليصة).', detail: 'طلب معلومات التأمين.' },
      { id: 'input_clinic_insurance_provider', type: SENDPULSE_TERMS.USER_INPUT, label: 'شركة التأمين', description: 'الرجاء إدخال اسم شركة التأمين.', detail: 'حفظ في متغير: insurance_provider', saveToVariable: 'insurance_provider' },
      { id: 'input_clinic_policy_number', type: SENDPULSE_TERMS.USER_INPUT, label: 'رقم البوليصة', description: 'ورقم بوليصة التأمين الخاصة بك؟', detail: 'حفظ في متغير: policy_number', saveToVariable: 'policy_number' },
      { id: 'action_clinic_save_insurance', type: SENDPULSE_TERMS.ACTION, label: 'حفظ التأمين في CRM', description: 'حفظ (شركة التأمين، رقم البوليصة) في ملف المريض.', detail: 'إضافة لـ CRM و إشعار الاستقبال.' },
      { id: 'msg_clinic_insurance_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد معلومات التأمين', description: 'شكراً لك! تم تسجيل معلومات التأمين الخاصة بك. هذا سيسرع عملية تسجيل الدخول عند وصولك.', detail: 'تأكيد نهائي.' },
      { id: 'obj_clinic_insurance_collected', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات تأمين تم جمعها', description: 'جمع معلومات التأمين بنجاح.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E0F2F7/80D8FF?text=CLINIC_Level3_Insurance_Collection',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'clinic_level3_post_visit_followup',
    name: 'المستوى 3: متابعة ما بعد الزيارة (VIP)',
    shortDescription: 'يرسل رسائل متابعة تلقائية للمرضى بعد زيارتهم للعيادة لجمع الملاحظات أو تذكيرهم بالمواعيد القادمة.',
    elements: [
      { id: 'start_clinic_3_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد 24 ساعة من انتهاء الموعد).` },
      { id: 'msg_clinic_followup_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة رسالة المتابعة', description: 'مرحباً {name}! نتمنى أن تكون زيارتك لعيادتنا كانت مريحة. هل لديك أي ملاحظات أو أسئلة بعد زيارتك؟', detail: 'رسالة متابعة ودودة.' },
      { id: 'susp_clinic_3_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_clinic_satisfaction', type: SENDPULSE_TERMS.USER_INPUT, label: 'استطلاع الرضا', description: 'هل أنت راضٍ عن الخدمة التي تلقيتها؟ (نعم/لا).', detail: 'حفظ في متغير: satisfaction_level', saveToVariable: 'satisfaction_level' },
      { id: 'filter_clinic_satisfaction', type: SENDPULSE_TERMS.FILTER, label: 'فلتر الرضا', description: 'إذا كان غير راضٍ، قم بتوجيه لموظف.', condition: 'satisfaction_level Contains "لا"' },
      { id: 'action_clinic_notify_manager', type: SENDPULSE_TERMS.ACTION, label: 'إشعار مدير العيادة', description: 'إرسال إشعار لمدير العيادة في حال عدم رضا المريض.', detail: 'إشعار داخلي.', indent: 1 },
      { id: 'msg_clinic_thank_feedback', type: SENDPULSE_TERMS.MESSAGE, label: 'شكر على الملاحظات', description: 'شكراً لملاحظاتك! نحن نسعى دائماً لتحسين خدماتنا.', detail: 'رسالة شكر.' },
      { id: 'obj_clinic_followup_complete', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: متابعة مكتملة', description: 'إتمام متابعة ما بعد الزيارة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/B2EBF2/4DD0E1?text=CLINIC_Level3_Post_Visit_Followup',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
];

const carRentalFlows: SendPulseFlowTemplate[] = [
  // Level 1 Flows
  {
    id: 'car_level1_welcome_types',
    name: 'المستوى 1: ترحيب وعرض أنواع السيارات',
    shortDescription: 'يرحب بالعميل ويعرض فئات السيارات المتاحة للإيجار.',
    elements: [
      { id: 'start_car_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند بدء المحادثة أو طلب كراء سيارة.` },
      { id: 'msg_car_welcome', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة ترحيب', description: 'أهلاً بك في وكالة تنقلات الجزائر! ما نوع السيارة التي تبحث عنها اليوم؟ (اقتصادية، عائلية، فاخرة)', detail: 'ترحيب وخيارات فئات.' },
      { id: 'susp_car_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_car_type', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار نوع السيارة', description: 'الرجاء اختيار الفئة المطلوبة.', detail: 'حفظ في متغير: car_type', saveToVariable: 'car_type' },
      { id: 'filter_car_type', type: SENDPULSE_TERMS.FILTER, label: 'فلتر نوع السيارة', description: 'توجيه العميل بناءً على اختيار الفئة.', condition: 'car_type Contains "فاخرة"' },
      { id: 'msg_car_luxury_info', type: SENDPULSE_TERMS.MESSAGE, label: 'معلومات سيارات فاخرة', description: 'سياراتنا الفاخرة توفر لك تجربة لا تُنسى. هل تود معرفة المزيد؟', detail: 'عرض مزايا الفئة الفاخرة.', indent: 1 },
      { id: 'obj_car_interest', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: اهتمام بالسيارة', description: 'العميل أبدى اهتماما بنوع سيارة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/F3E5F5/AF52B8?text=CAR_Level1_Welcome_Types',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'car_level1_faqs_basic',
    name: 'المستوى 1: أسئلة متكررة أساسية',
    shortDescription: 'يوفر إجابات فورية عن الأسئلة الشائعة حول شروط الكراء، التأمين، ومتطلبات العمر.',
    elements: [
      { id: 'start_car_1_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "شروط" أو "تأمين".` },
      { id: 'msg_car_faq_menu', type: SENDPULSE_TERMS.MESSAGE, label: 'قائمة الأسئلة الشائعة', description: 'كيف يمكنني مساعدتك؟ هل لديك سؤال حول (شروط الكراء، التأمين، متطلبات العمر)؟', detail: 'خيارات FAQ.' },
      { id: 'susp_car_1_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_car_faq_choice', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار السؤال', description: 'الرجاء الاختيار.', detail: 'حفظ في متغير: faq_question', saveToVariable: 'faq_question' },
      { id: 'filter_car_terms', type: SENDPULSE_TERMS.FILTER, label: 'فلتر شروط الكراء', description: 'توجيه لإجابة شروط الكراء.', condition: 'faq_question Contains "شروط الكراء"' },
      { id: 'msg_car_terms_answer', type: SENDPULSE_TERMS.MESSAGE, label: 'إجابة شروط الكراء', description: 'الشروط تشمل: رخصة سياقة سارية، بطاقة تعريف، وسند إقامة. العمر الأدنى 21 سنة.', detail: 'شرح الشروط.', indent: 1 },
      { id: 'filter_car_insurance', type: SENDPULSE_TERMS.FILTER, label: 'فلتر التأمين', description: 'توجيه لإجابة التأمين.', condition: 'faq_question Contains "التأمين"' },
      { id: 'msg_car_insurance_answer', type: SENDPULSE_TERMS.MESSAGE, label: 'إجابة التأمين', description: 'تأمين شامل متوفر كخيار إضافي. يرجى الاستفسار عند الحجز للحصول على التفاصيل.', detail: 'شرح التأمين.', indent: 1 },
      { id: 'obj_car_faq_answered', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: أسئلة مجاب عنها', description: 'إجابة أسئلة شائعة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/EDE7F6/7B1FA2?text=CAR_Level1_FAQs_Basic',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'car_level1_contact_us',
    name: 'المستوى 1: اتصل بنا',
    shortDescription: 'يوفر معلومات الاتصال بالوكالة ويوجه الزبائن للاتصال المباشر.',
    elements: [
      { id: 'start_car_1_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "الاتصال" أو "رقم الهاتف".` },
      { id: 'msg_car_contact_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة الاتصال', description: 'للتحدث مع أحد ممثلينا، يرجى الاتصال بنا على الرقم التالي:', detail: 'مقدمة لمعلومات الاتصال.' },
      { id: 'susp_car_1_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_car_phone', type: SENDPULSE_TERMS.MESSAGE, label: 'رقم الهاتف', description: '📞 05XX-XXX-XXXX (متوفر 9 صباحاً - 6 مساءً).', detail: 'رقم هاتف الوكالة.' },
      { id: 'obj_car_contact_initiated', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: بدأ اتصال', description: 'العميل بدأ عملية الاتصال بالوكالة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/D1C4E9/4527A0?text=CAR_Level1_Contact_Us',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  // Level 2 Flows
  {
    id: 'car_level2_ai_availability_quote',
    name: 'المستوى 2: AI للتوفر والتسعير الذكي',
    shortDescription: 'يستخدم الذكاء الاصطناعي للتحقق من توفر السيارات وتقديم تسعيرة تقديرية بناءً على المدة والنوع.',
    elements: [
      { id: 'start_car_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `بعد اختيار نوع السيارة.` },
      { id: 'msg_car_ai_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب تواريخ الكراء', description: 'لأي مدة وابتداءً من أي تاريخ تحتاج السيارة؟ (مثال: 3 أيام من 2024-06-15)', detail: 'طلب لمدخل AI.' },
      { id: 'input_car_dates', type: SENDPULSE_TERMS.USER_INPUT, label: 'تحديد تواريخ الكراء', description: 'العميل يحدد التواريخ.', detail: 'حفظ في متغير: rental_dates', saveToVariable: 'rental_dates' },
      { id: 'api_car_ai_check', type: SENDPULSE_TERMS.API_IA, label: 'API AI: التحقق من التوفر/التسعير', description: 'إرسال نوع السيارة والتواريخ للـ AI للتحقق من التوفر وتقديم سعر تقديري.', detail: 'مدخلات: {car_type}, {rental_dates}، مخرجات: {ai_availability}, {ai_price}' },
      { id: 'msg_car_ai_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بالتوفر والسعر', description: 'متوفرة! السعر التقديري هو {ai_price} دج. هل ترغب في تأكيد الحجز؟', detail: 'عرض توفر وسعر AI.' },
      { id: 'filter_car_confirm_ai', type: SENDPULSE_TERMS.FILTER, label: 'فلتر تأكيد AI', description: 'هل العميل يؤكد استجابة AI؟', condition: 'العميل يؤكد؟' },
      { id: 'obj_car_ai_engaged', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تسعير بمساعدة AI', description: 'العميل يتفاعل مع الـ AI للحصول على تسعيرة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/D1C4E9/4527A0?text=CAR_Level2_AI_Availability_Quote',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'car_level2_custom_request_ai',
    name: 'المستوى 2: طلبات السيارات المخصصة (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي للتعامل مع طلبات السيارات الخاصة أو التي تتطلب مواصفات غير قياسية.',
    elements: [
      { id: 'start_car_2_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "سيارة معينة" أو "مواصفات خاصة".` },
      { id: 'msg_car_custom_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب مواصفات السيارة', description: 'هل تبحث عن سيارة بمواصفات خاصة أو لديك طلب محدد؟ يرجى وصفه.', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_car_custom_spec', type: SENDPULSE_TERMS.USER_INPUT, label: 'مواصفات العميل', description: 'العميل يصف طلبه.', detail: 'حفظ في متغير: custom_car_spec', saveToVariable: 'custom_car_spec' },
      { id: 'api_car_ai_custom_match', type: SENDPULSE_TERMS.API_IA, label: 'API AI: مطابقة طلبات مخصصة', description: 'الـ AI يطابق طلب العميل مع الأسطول المتاح أو يقترح أفضل بديل.', detail: 'مدخلات: {custom_car_spec}، مخرجات: {ai_custom_match}' },
      { id: 'msg_car_ai_custom_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بالسيارة المخصصة', description: '{ai_custom_match}. هل هذا ما تبحث عنه؟', detail: 'عرض اقتراح AI لسيارة مخصصة.' },
      { id: 'obj_car_custom_match', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: طلب مخصص متطابق', description: 'تلبية طلب سيارة بمواصفات خاصة بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E1BEE7/8E24AA?text=CAR_Level2_Custom_Request_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'car_level2_damage_report_ai',
    name: 'المستوى 2: تقرير الأضرار الأولية (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لجمع تقارير الأضرار الأولية للسيارات المستأجرة وتبسيط عملية المطالبة.',
    elements: [
      { id: 'start_car_2_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند سؤال عن "تقرير ضرر").` },
      { id: 'msg_car_damage_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة تقرير الأضرار', description: 'نحن نأسف لسماع ذلك! لمساعدتك، يرجى وصف الضرر بإيجاز.', detail: 'طلب وصف الضرر.' },
      { id: 'input_car_damage_desc', type: SENDPULSE_TERMS.USER_INPUT, label: 'وصف الضرر', description: 'العميل يصف الضرر.', detail: 'حفظ في متغير: damage_description', saveToVariable: 'damage_description' },
      { id: 'api_car_ai_damage_assessment', type: SENDPULSE_TERMS.API_IA, label: 'API AI: تقييم الضرر الأولي', description: `الـ AI يقدم تقييماً أولياً للضرر {damage_description} ويوجه للخطوات التالية.`, detail: 'مدخلات: {damage_description}، مخرجات: {ai_damage_advice}' },
      { id: 'msg_car_ai_damage_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بتقييم الضرر', description: 'شكراً لوصفك. {ai_damage_advice}. يرجى تزويدنا برقم حجزك لتسجيل المطالبة.', detail: 'عرض تقييم AI وطلب معلومات.' },
      { id: 'obj_car_damage_reported', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: ضرر تم الإبلاغ عنه', description: 'الإبلاغ عن ضرر في السيارة بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/EFEBE9/BCAAA4?text=CAR_Level2_Damage_Report_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  // Level 3 Flows
  {
    id: 'car_level3_full_booking_docs',
    name: 'المستوى 3: إتمام الحجز وتوجيه للوثائق',
    shortDescription: 'مسار كامل لجمع تفاصيل الحجز، تأكيدها، وتوجيه العميل بشأن الوثائق المطلوبة وتحديث CRM.',
    elements: [
      { id: 'start_car_3', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد تأكيد الحجز).` },
      { id: 'input_car_name', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع اسم العميل', description: 'الرجاء إدخال اسمك الكامل.', detail: 'حفظ في متغير: customer_name', saveToVariable: 'customer_name' },
      { id: 'input_car_phone', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع رقم الهاتف', description: 'ورقم هاتفك لتأكيد الحجز؟', detail: 'حفظ في متغير: phone_number', saveToVariable: 'phone_number', validation: 'رقم هاتف' },
      { id: 'input_car_pickup_location', type: SENDPULSE_TERMS.USER_INPUT, label: 'مكان الاستلام', description: 'ما هو مكان الاستلام المفضل؟', detail: 'حفظ في متغير: pickup_location', saveToVariable: 'pickup_location' },
      { id: 'action_car_save_booking', type: SENDPULSE_TERMS.ACTION, label: 'حفظ الحجز في CRM', description: 'حفظ (اسم العميل، الهاتف، نوع السيارة، التواريخ، مكان الاستلام) كـ حجز جديد.', detail: 'إضافة لـ CRM و إشعار الوكالة.' },
      { id: 'msg_car_docs_info', type: SENDPULSE_TERMS.MESSAGE, label: 'معلومات الوثائق', description: 'لإتمام عملية الاستلام، يرجى إحضار رخصة السياقة سارية، بطاقة التعريف، وإثبات إقامة.', detail: 'شرح الوثائق المطلوبة.' },
      { id: 'msg_car_confirmed', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة تأكيد الحجز', description: 'تم حجز سيارتك {car_type} بنجاح يا {customer_name}! سنتصل بك لتأكيد التفاصيل النهائية.', detail: 'تأكيد نهائي.' },
      { id: 'obj_car_booked', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: سيارة محجوزة', description: 'إتمام حجز سيارة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/D1C4E9/4527A0?text=CAR_Level3_Full_Booking_Docs',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'car_level3_rental_agreement_send',
    name: 'المستوى 3: إرسال اتفاقية الكراء',
    shortDescription: 'يقوم بإرسال اتفاقية الكراء بشكل آلي للعميل بعد تأكيد الحجز للمراجعة والتوقيع.',
    elements: [
      { id: 'start_car_3_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد تأكيد حجز السيارة).` },
      { id: 'msg_car_agreement_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة اتفاقية الكراء', description: 'لإكمال حجزك، يرجى مراجعة اتفاقية الكراء الخاصة بنا. ستجدها في الرابط التالي:', detail: 'مقدمة للاتفاقية.' },
      { id: 'susp_car_3_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_car_agreement_link', type: SENDPULSE_TERMS.MESSAGE, label: 'رابط الاتفاقية', description: '[رابط اتفاقية الكراء] (PDF). يرجى قراءتها بعناية. هل لديك أي أسئلة؟', detail: 'إرسال رابط الاتفاقية.' },
      { id: 'action_car_update_status', type: SENDPULSE_TERMS.ACTION, label: 'تحديث حالة الحجز', description: 'تحديث حالة الحجز في CRM إلى "اتفاقية مرسلة".', detail: 'تحديث CRM.' },
      { id: 'obj_car_agreement_sent', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: اتفاقية مرسلة', description: 'إرسال اتفاقية الكراء بنجاح.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E6EE9C/AFB42B?text=CAR_Level3_Rental_Agreement_Send',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'car_level3_vip_fleet_access',
    name: 'المستوى 3: الوصول لأسطول VIP',
    shortDescription: 'يمنح عملاء VIP إمكانية الوصول الحصري إلى أسطول السيارات الفاخرة ويقدم خدمة حجز شخصية.',
    elements: [
      { id: 'start_car_3_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (دعوة لعملاء VIP أو طلب سيارة فاخرة جداً).` },
      { id: 'msg_car_vip_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'ترحيب VIP', description: 'أهلاً بك عميلنا المميز {name}! يسعدنا تقديم مجموعتنا الحصرية من السيارات الفاخرة المصممة خصيصاً لك.', detail: 'ترحيب VIP وعرض أسطول.' },
      { id: 'susp_car_3_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_car_vip_gallery', type: SENDPULSE_TERMS.MESSAGE, label: 'معرض سيارات VIP', description: 'عرض Gallery لسيارات VIP (مثلاً: Mercedes S-Class, BMW 7 Series).', detail: 'عرض Gallery للسيارات الفاخرة.' },
      { id: 'input_car_vip_selection', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار سيارة VIP', description: 'أي سيارة تثير اهتمامك؟', detail: 'حفظ في متغير: vip_car_selection', saveToVariable: 'vip_car_selection' },
      { id: 'action_car_notify_vip_agent', type: SENDPULSE_TERMS.ACTION, label: 'إشعار وكيل VIP', description: 'إرسال إشعار لوكيل حجوزات VIP لتولي الطلب.', detail: 'إشعار داخلي عاجل.' },
      { id: 'msg_car_vip_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد طلب VIP', description: 'شكراً لاختيارك {vip_car_selection}! سيتواصل معك وكيل VIP الخاص بك لإتمام الحجز.', detail: 'رسالة تأكيد وتوجيه للوكيل.' },
      { id: 'obj_car_vip_booked', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: سيارة VIP محجوزة', description: 'العميل حجز سيارة من أسطول VIP.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/BDBDBD/424242?text=CAR_Level3_VIP_Fleet_Access',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
];

const pharmacyFlows: SendPulseFlowTemplate[] = [
  // Level 1 Flows
  {
    id: 'pharma_level1_welcome_inquiry',
    name: 'المستوى 1: ترحيب واستفسار عن المنتجات',
    shortDescription: 'يرحب بالزبون ويستقبل استفسارات بسيطة عن توفر الأدوية والمنتجات.',
    elements: [
      { id: 'start_pharma_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند بدء المحادثة أو طلب دواء.` },
      { id: 'msg_pharma_welcome', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة ترحيب', description: 'أهلاً بك في صيدلية صحة وعافية! كيف يمكنني مساعدتك؟ ما هو الدواء/المنتج الذي تبحث عنه؟', detail: 'ترحيب واستفسار مباشر.' },
      { id: 'susp_pharma_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_pharma_product', type: SENDPULSE_TERMS.USER_INPUT, label: 'استفسار عن دواء/منتج', description: 'الرجاء إدخال اسم الدواء أو المنتج.', detail: 'حفظ في متغير: requested_product', saveToVariable: 'requested_product' },
      { id: 'filter_pharma_product_known', type: SENDPULSE_TERMS.FILTER, label: 'فلتر المنتج معروف؟', description: 'هل المنتج معروف ومتاح في قاعدة بيانات بسيطة؟', condition: 'requested_product Known', ifTrue: 'نعم', ifFalse: 'لا' },
      { id: 'msg_pharma_available', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد توفر بسيط', description: '{requested_product} متوفر لدينا. هل ترغب في المتابعة؟', detail: 'تأكيد فوري.', indent: 1 },
      { id: 'msg_pharma_not_found', type: SENDPULSE_TERMS.MESSAGE, label: 'منتج غير معروف', description: 'عذراً، لم أجد {requested_product} حالياً. هل تبحث عن شيء آخر؟', detail: 'رسالة بديلة.', indent: 1 },
      { id: 'obj_pharma_inquiry', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: استفسار عن منتج', description: 'الزبون يستفسر عن منتج.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FBE9E7/FF5252?text=PHARMA_Level1_Welcome_Inquiry',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'pharma_level1_basic_contact_info',
    name: 'المستوى 1: معلومات الاتصال وخدمات الطوارئ',
    shortDescription: 'يوفر معلومات الاتصال بالصيدلية ويجيب عن أسئلة خدمات الطوارئ.',
    elements: [
      { id: 'start_pharma_1_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "اتصال" أو "طوارئ".` },
      { id: 'msg_pharma_contact', type: SENDPULSE_TERMS.MESSAGE, label: 'معلومات الاتصال', description: 'للتواصل: 023-XXX-XXXX. ساعات العمل: 8 صباحاً - 10 مساءً.', detail: 'تفاصيل الاتصال.' },
      { id: 'susp_pharma_1_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_pharma_emergency', type: SENDPULSE_TERMS.MESSAGE, label: 'خدمات الطوارئ', description: 'في حالات الطوارئ بعد ساعات العمل، يرجى الاتصال على رقم الحراسة: 07XX-XXX-XXXX.', detail: 'معلومات طوارئ.' },
      { id: 'obj_pharma_contact_info', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات اتصال', description: 'تقديم معلومات الاتصال والطوارئ.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFEBEE/D32F2F?text=PHARMA_Level1_Basic_Contact',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'pharma_level1_health_tips',
    name: 'المستوى 1: نصائح صحية عامة',
    shortDescription: 'يقدم نصائح صحية عامة وتوعوية حول مواضيع شائعة (مع تحذير بعدم استبدال استشارة الطبيب).',
    elements: [
      { id: 'start_pharma_1_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند سؤال عن "نصائح صحية").` },
      { id: 'msg_pharma_tips_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة النصائح', description: 'صحتك تهمنا! إليكِ بعض النصائح العامة لتحسين عافيتكِ:', detail: 'مقدمة للنصائح الصحية.' },
      { id: 'susp_pharma_1_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_pharma_tips_content', type: SENDPULSE_TERMS.MESSAGE, label: 'محتوى النصائح', description: '1. اشرب الكثير من الماء. 2. مارس الرياضة بانتظام. 3. اتبع نظاماً غذائياً متوازناً. تذكر، هذه ليست نصائح طبية مباشرة.', detail: 'نصائح صحية بسيطة.' },
      { id: 'obj_pharma_health_tips_viewed', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: نصائح صحية', description: 'الزبون شاهد نصائح صحية عامة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFCDD2/C62828?text=PHARMA_Level1_Health_Tips',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  // Level 2 Flows
  {
    id: 'pharma_level2_ai_complex_inquiry',
    name: 'المستوى 2: AI لاستفسارات معقدة وتوصيات',
    shortDescription: 'يستخدم الذكاء الاصطناعي للإجابة على أسئلة صحية عامة وتقديم توصيات لمنتجات العناية غير الدوائية.',
    elements: [
      { id: 'start_pharma_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال صحي عام أو طلب توصية.` },
      { id: 'msg_pharma_ai_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب استفسار صحي/تجميلي', description: 'كيف يمكنني مساعدتك اليوم؟ (مثال: نصائح للعناية بالبشرة الجافة، دواء للبرد، فيتامينات معينة)', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_pharma_query', type: SENDPULSE_TERMS.USER_INPUT, label: 'استفسار العميل', description: 'الزبون يطرح استفساره.', detail: 'حفظ في متغير: customer_query', saveToVariable: 'customer_query' },
      { id: 'api_pharma_ai_answer', type: SENDPULSE_TERMS.API_IA, label: 'API AI: إجابة/توصية', description: 'إرسال استفسار العميل للـ AI للرد عليه أو تقديم توصية لمنتج.', detail: 'مدخلات: {customer_query}، مخرجات: {ai_response}' },
      { id: 'msg_pharma_ai_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI', description: '{ai_response}. هل تحتاج مساعدة أخرى؟', detail: 'عرض إجابة/توصية AI (مع التأكيد على عدم تقديم نصائح طبية مباشرة).' },
      { id: 'filter_pharma_ai_followup', type: SENDPULSE_TERMS.FILTER, label: 'فلتر متابعة AI', description: 'هل العميل يطلب متابعة؟', condition: 'العميل يطلب المزيد؟' },
      { id: 'obj_pharma_ai_info', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات/توصيات AI', description: 'تقديم معلومات أو توصيات عبر الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFEBEE/D32F2F?text=PHARMA_Level2_AI_Complex_Inquiry',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'pharma_level2_medication_interaction_ai',
    name: 'المستوى 2: معلومات التفاعلات الدوائية (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لتوفير معلومات عامة حول التفاعلات الدوائية المحتملة (مع تحذير بعدم استبدال استشارة الطبيب).',
    elements: [
      { id: 'start_pharma_2_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "تفاعلات دوائية".` },
      { id: 'msg_pharma_interaction_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب أسماء الأدوية', description: 'لتقديم معلومات عامة، يرجى تزويدي بأسماء الأدوية التي تتناولها (واحد أو أكثر).', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_pharma_meds', type: SENDPULSE_TERMS.USER_INPUT, label: 'أسماء الأدوية', description: 'الزبون يدخل أسماء الأدوية.', detail: 'حفظ في متغير: medications_list', saveToVariable: 'medications_list' },
      { id: 'api_pharma_ai_interactions', type: SENDPULSE_TERMS.API_IA, label: 'API AI: تفاعلات دوائية', description: `الـ AI يقدم معلومات عامة عن التفاعلات المحتملة للأدوية {medications_list} مع تحذير طبي.`, detail: 'مدخلات: {medications_list}، مخرجات: {ai_interactions_info}' },
      { id: 'msg_pharma_ai_interactions_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بالتفاعلات', description: '{ai_interactions_info}. تذكر، هذه المعلومات لا تغني عن استشارة الطبيب أو الصيدلي.', detail: 'عرض معلومات التفاعلات مع تحذير.' },
      { id: 'obj_pharma_interactions_info', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات تفاعلات AI', description: 'تقديم معلومات عن التفاعلات الدوائية بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFCDD2/C62828?text=PHARMA_Level2_Med_Interactions_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'pharma_level2_product_recommendation_ai',
    name: 'المستوى 2: توصيات منتجات (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لتقديم توصيات لمنتجات العناية الشخصية أو الفيتامينات بناءً على اهتمامات الزبون.',
    elements: [
      { id: 'start_pharma_2_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند سؤال عن "منتج للبشرة" أو "فيتامينات").` },
      { id: 'msg_pharma_product_rec_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب اهتمام المنتج', description: 'ما الذي تبحث عنه تحديداً؟ (مثال: مرطب للبشرة الدهنية، فيتامين سي، شامبو للشعر الجاف).', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_pharma_product_interest', type: SENDPULSE_TERMS.USER_INPUT, label: 'اهتمام الزبون بالمنتج', description: 'الزبون يصف اهتمامه.', detail: 'حفظ في متغير: product_interest', saveToVariable: 'product_interest' },
      { id: 'api_pharma_ai_product_rec', type: SENDPULSE_TERMS.API_IA, label: 'API AI: توصية منتج', description: `الـ AI يقترح منتجاً مناسباً بناءً على {product_interest}.`, detail: 'مدخلات: {product_interest}، مخرجات: {ai_product_recommendation}' },
      { id: 'msg_pharma_ai_product_rec_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بتوصية المنتج', description: 'بناءً على اهتمامك، نقترح عليك: {ai_product_recommendation}. هل تود معرفة المزيد عنه؟', detail: 'عرض توصية AI.' },
      { id: 'obj_pharma_product_rec_ai', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: توصية منتج AI', description: 'تقديم توصية لمنتج بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFDDC1/FF9800?text=PHARMA_Level2_Product_Rec_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  // Level 3 Flows
  {
    id: 'pharma_level3_delivery_prescription',
    name: 'المستوى 3: إتمام طلب التوصيل والوصفات',
    shortDescription: 'مسار كامل لجمع تفاصيل طلبات التوصيل، التعامل مع الوصفات الطبية (بشكل غير مباشر)، وتحديث CRM.',
    elements: [
      { id: 'start_pharma_3', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد قرار التوصيل).` },
      { id: 'input_pharma_name', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع اسم العميل', description: 'الرجاء إدخال اسمك الكامل.', detail: 'حفظ في متغير: customer_name', saveToVariable: 'customer_name' },
      { id: 'input_pharma_phone', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع رقم الهاتف', description: 'ورقم هاتفك لتأكيد التوصيل؟', detail: 'حفظ في متغير: phone_number', saveToVariable: 'phone_number', validation: 'رقم هاتف' },
      { id: 'input_pharma_address', type: SENDPULSE_TERMS.USER_INPUT, label: 'عنوان التوصيل', description: 'الرجاء إدخال عنوان التوصيل كاملاً والولاية.', detail: 'حفظ في متغير: delivery_address, wilaya', saveToVariable: 'delivery_info' },
      { id: 'msg_pharma_prescription_note', type: SENDPULSE_TERMS.MESSAGE, label: 'ملاحظة الوصفة الطبية', description: 'إذا كان طلبك يتطلب وصفة طبية، يرجى تجهيزها عند وصول مندوب التوصيل.', detail: 'تذكير بالوصفة.' },
      { id: 'action_pharma_create_delivery', type: SENDPULSE_TERMS.ACTION, label: 'إنشاء طلب توصيل', description: 'حفظ تفاصيل الطلب والتوصيل في CRM.', detail: 'إضافة لـ CRM و إشعار فريق التوصيل.' },
      { id: 'msg_pharma_delivery_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد طلب التوصيل', description: 'تم تسجيل طلبك يا {customer_name}! سيصلك في أقرب وقت. شكراً لثقتك.', detail: 'رسالة تأكيد نهائية.' },
      { id: 'obj_pharma_delivery_complete', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: طلب توصيل مكتمل', description: 'إتمام طلب توصيل دواء.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFCDD2/C62828?text=PHARMA_Level3_Delivery_Prescription',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'pharma_level3_repeat_prescription_order',
    name: 'المستوى 3: طلب إعادة صرف دواء (وصفة متكررة)',
    shortDescription: 'يسهل عملية إعادة طلب الأدوية المزمنة أو المتكررة التي تتطلب وصفة طبية (مع معالجة غير مباشرة للوصفة).',
    elements: [
      { id: 'start_pharma_3_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند طلب "إعادة صرف دواء").` },
      { id: 'msg_pharma_repeat_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب اسم الدواء', description: 'لإعادة صرف دوائك، يرجى تزويدنا باسم الدواء ورقم الوصفة السابقة إن وجدت.', detail: 'طلب معلومات الدواء.' },
      { id: 'input_pharma_repeat_med_name', type: SENDPULSE_TERMS.USER_INPUT, label: 'اسم الدواء', description: 'الرجاء إدخال اسم الدواء بالضبط.', detail: 'حفظ في متغير: repeat_med_name', saveToVariable: 'repeat_med_name' },
      { id: 'input_pharma_prescription_ref', type: SENDPULSE_TERMS.USER_INPUT, label: 'رقم الوصفة السابقة (اختياري)', description: 'هل لديك رقم الوصفة السابقة؟ (اختياري)', detail: 'حفظ في متغير: old_prescription_ref', saveToVariable: 'old_prescription_ref' },
      { id: 'msg_pharma_re_prescription_note', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد الوصفة', description: 'يرجى العلم أن هذا الطلب يخضع لمراجعة الصيدلي. قد نطلب منك إحضار الوصفة الأصلية عند الاستلام.', detail: 'تذكير إلزامي.' },
      { id: 'action_pharma_notify_pharmacist', type: SENDPULSE_TERMS.ACTION, label: 'إشعار الصيدلي', description: 'إرسال إشعار للصيدلي بطلب إعادة صرف دواء.', detail: 'إشعار داخلي لتأكيد الطلب.' },
      { id: 'msg_pharma_repeat_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد طلب الإعادة', description: 'تم تسجيل طلبك لإعادة صرف {repeat_med_name}. سنتصل بك قريباً لتأكيد التوفر والاستلام.', detail: 'رسالة تأكيد نهائية.' },
      { id: 'obj_pharma_repeat_order', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: طلب إعادة صرف', description: 'إتمام طلب إعادة صرف دواء.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFC107/FFA000?text=PHARMA_Level3_Repeat_Prescription',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'pharma_level3_vip_consultation',
    name: 'المستوى 3: استشارة صيدلانية VIP',
    shortDescription: 'يوفر لعملاء VIP إمكانية طلب استشارة صيدلانية خاصة ومباشرة عبر البوت.',
    elements: [
      { id: 'start_pharma_3_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (دعوة لعملاء VIP أو طلب استشارة خاصة).` },
      { id: 'msg_pharma_vip_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'ترحيب VIP بالاستشارة', description: 'مرحباً بك عميلنا المميز {name}! يسرنا تقديم خدمة الاستشارة الصيدلانية الخاصة بك. كيف يمكنني خدمتك اليوم؟', detail: 'ترحيب VIP وطلب استشارة.' },
      { id: 'input_pharma_vip_query', type: SENDPULSE_TERMS.USER_INPUT, label: 'استفسار VIP', description: 'الرجاء وصف استفسارك أو مشكلتك الصحية التي تحتاج استشارة بشأنها (مع التأكيد على عدم تقديم تشخيص).', detail: 'حفظ في متغير: vip_consult_query', saveToVariable: 'vip_consult_query' },
      { id: 'action_pharma_notify_pharmacist_vip', type: SENDPULSE_TERMS.ACTION, label: 'إشعار الصيدلي VIP', description: 'إرسال إشعار للصيدلي المناوب بوجود طلب استشارة VIP مع تفاصيل الاستفسار.', detail: 'إشعار داخلي عاجل.' },
      { id: 'msg_pharma_vip_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد استشارة VIP', description: 'تم استلام استفسارك يا {name}! سيتواصل معك الصيدلي المختص مباشرة عبر الهاتف خلال 15 دقيقة.', detail: 'رسالة تأكيد وتوجيه للصيدلي.' },
      { id: 'obj_pharma_vip_consult_requested', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: استشارة VIP مطلوبة', description: 'العميل طلب استشارة صيدلانية VIP.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFE0B2/FF8F00?text=PHARMA_Level3_VIP_Consultation',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
];

const fitnessCenterFlows: SendPulseFlowTemplate[] = [
  // Level 1 Flows
  {
    id: 'fitness_level1_welcome_trial',
    name: 'المستوى 1: ترحيب وحصة تجريبية',
    shortDescription: 'يرحب بالمشتركين الجدد ويقدم عرضاً لحصة تجريبية مجانية.',
    elements: [
      { id: 'start_fitness_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند بدء المحادثة أو طلب اشتراك.` },
      { id: 'msg_fitness_welcome', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة ترحيب', description: 'مرحباً بك في مركز صحة وقوة! هل أنت مستعد لرحلة اللياقة؟ نقدم حصة تجريبية مجانية!', detail: 'ترحيب حماسي وعرض حصة.' },
      { id: 'susp_fitness_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'filter_fitness_trial_interest', type: SENDPULSE_TERMS.FILTER, label: 'فلتر اهتمام بالحصة', description: 'هل العميل مهتم بالحصة التجريبية؟', condition: 'العميل يوافق؟' },
      { id: 'input_fitness_name_phone', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع الاسم والهاتف', description: 'للحجز، يرجى تزويدنا باسمك ورقم هاتفك.', detail: 'حفظ في متغير: name, phone_number', saveToVariable: 'name_phone', indent: 1 },
      { id: 'obj_fitness_trial_lead', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: عميل محتمل حصة تجريبية', description: 'جمع بيانات عميل محتمل لحصة تجريبية.' },
      { id: 'msg_fitness_no_trial', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة بدون حصة', description: 'لا مشكلة! هل ترغب في معرفة المزيد عن برامجنا؟', detail: 'توجيه لخيارات أخرى.', indent: 1 },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E8F5E9/4CAF50?text=FITNESS_Level1_Welcome_Trial',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'fitness_level1_class_schedule',
    name: 'المستوى 1: جدول الحصص',
    shortDescription: 'يعرض جدول الحصص الأسبوعي المتاح في المركز مع أوقات المدربين.',
    elements: [
      { id: 'start_fitness_1_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "جدول الحصص".` },
      { id: 'msg_fitness_schedule_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة جدول الحصص', description: 'أهلاً بك! إليك جدول حصصنا لهذا الأسبوع. أي يوم يناسبك؟', detail: 'مقدمة لجدول الحصص.' },
      { id: 'susp_fitness_1_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_fitness_schedule_details', type: SENDPULSE_TERMS.MESSAGE, label: 'تفاصيل الجدول', description: 'الاثنين: يوغا (10:00 صباحاً)، زومبا (5:00 مساءً). الثلاثاء: كمال أجسام (11:00 صباحاً)، كارديو (6:00 مساءً).', detail: 'عرض تفصيلي للجدول.' },
      { id: 'obj_fitness_schedule_viewed', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: مشاهدة الجدول', description: 'العميل شاهد جدول الحصص.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/DCEDC8/689F38?text=FITNESS_Level1_Class_Schedule',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'fitness_level1_facilities_info',
    name: 'المستوى 1: معلومات المرافق',
    shortDescription: 'يقدم معلومات عن المرافق المتاحة في المركز (قاعة حديد، مسبح، قاعات جماعية، إلخ).',
    elements: [
      { id: 'start_fitness_1_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "مرافق" أو "تجهيزات".` },
      { id: 'msg_fitness_facilities_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة المرافق', description: 'مركزنا مجهز بأحدث المرافق لراحتك. لدينا:', detail: 'مقدمة لمرافق المركز.' },
      { id: 'susp_fitness_1_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_fitness_facilities_details', type: SENDPULSE_TERMS.MESSAGE, label: 'تفاصيل المرافق', description: 'قاعة حديد مجهزة بالكامل، مسبح أولمبي، غرف تبديل ملابس واسعة، قاعات حصص جماعية.', detail: 'قائمة بالمرافق المتاحة.' },
      { id: 'obj_fitness_facilities_viewed', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: مشاهدة المرافق', description: 'العميل شاهد معلومات المرافق.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/C8E6C9/2E7D32?text=FITNESS_Level1_Facilities_Info',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  // Level 2 Flows
  {
    id: 'fitness_level2_ai_program_advice',
    name: 'المستوى 2: AI لنصائح البرامج وتوصياتها',
    shortDescription: 'يستخدم الذكاء الاصطناعي لتقديم نصائح برامج تدريبية مخصصة وتوصيات بناءً على أهداف المشترك.',
    elements: [
      { id: 'start_fitness_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن برنامج أو هدف لياقة.` },
      { id: 'msg_fitness_ai_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب أهداف اللياقة', description: 'ما هو هدفك من التمارين؟ (مثال: بناء عضلات، خسارة وزن، زيادة مرونة، تحسين التحمل)', detail: 'طلب لمدخل AI.' },
      { id: 'input_fitness_goal', type: SENDPULSE_TERMS.USER_INPUT, label: 'أهداف المشترك', description: 'المشترك يصف أهدافه.', detail: 'حفظ في متغير: fitness_goal', saveToVariable: 'fitness_goal' },
      { id: 'api_fitness_ai_recommend', type: SENDPULSE_TERMS.API_IA, label: 'API AI: توصيات برامج', description: 'إرسال أهداف المشترك للـ AI لتقديم توصيات ببرامج تدريبية مناسبة.', detail: 'مدخلات: {fitness_goal}، مخرجات: {ai_program_recommendation}' },
      { id: 'msg_fitness_ai_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بتوصية البرنامج', description: 'بناءً على هدفك، نقترح عليك برنامج {ai_program_recommendation}. هل هذا ما تبحث عنه؟', detail: 'عرض توصية برنامج AI.' },
      { id: 'filter_fitness_confirm_ai', type: SENDPULSE_TERMS.FILTER, label: 'فلتر تأكيد AI', description: 'هل المشترك يؤكد توصية AI؟', condition: 'المشترك يؤكد؟' },
      { id: 'obj_fitness_ai_engaged', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تفاعل مع AI للبرامج', description: 'المشترك يتفاعل مع الـ AI للبرامج.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/C8E6C9/2E7D32?text=FITNESS_Level2_AI_Program_Advice',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'fitness_level2_personal_trainer_match_ai',
    name: 'المستوى 2: مطابقة مدرب شخصي (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لمطابقة المشتركين بمدرب شخصي مناسب بناءً على أهدافهم وتفضيلاتهم.',
    elements: [
      { id: 'start_fitness_2_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند طلب "مدرب شخصي".` },
      { id: 'msg_fitness_trainer_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب تفضيلات المدرب', description: 'هل تبحث عن مدرب متخصص في (بناء العضلات، خسارة الوزن، التغذية)؟ وما هو جنس المدرب المفضل؟', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_fitness_trainer_pref', type: SENDPULSE_TERMS.USER_INPUT, label: 'تفضيلات المدرب', description: 'المشترك يصف تفضيلاته.', detail: 'حفظ في متغير: trainer_preferences', saveToVariable: 'trainer_preferences' },
      { id: 'api_fitness_ai_trainer_match', type: SENDPULSE_TERMS.API_IA, label: 'API AI: مطابقة المدرب', description: `الـ AI يطابق المشترك مع أفضل مدرب متاح بناءً على {trainer_preferences}.`, detail: 'مدخلات: {trainer_preferences}، مخرجات: {ai_trainer_match}' },
      { id: 'msg_fitness_ai_trainer_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بالمدرب', description: 'بناءً على تفضيلاتك، نقترح عليك المدرب {ai_trainer_match}. هل تود حجز حصة تجريبية معه؟', detail: 'عرض المدرب المقترح.' },
      { id: 'obj_fitness_trainer_matched', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: مدرب متطابق AI', description: 'مطابقة المشترك بمدرب شخصي بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/A5D6A7/388E3C?text=FITNESS_Level2_Trainer_Match_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'fitness_level2_nutrition_advice_ai',
    name: 'المستوى 2: نصائح تغذية (AI)',
    shortDescription: 'يقدم الذكاء الاصطناعي نصائح تغذوية عامة بناءً على أهداف اللياقة البدنية للمشترك.',
    elements: [
      { id: 'start_fitness_2_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "تغذية" أو "نظام غذائي".` },
      { id: 'msg_fitness_nutrition_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب أهداف التغذية', description: 'ما هو هدفك من التغذية؟ (مثال: خسارة وزن، بناء عضلات، صحة عامة).', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_fitness_nutrition_goal', type: SENDPULSE_TERMS.USER_INPUT, label: 'أهداف التغذية', description: 'المشترك يصف أهدافه التغذوية.', detail: 'حفظ في متغير: nutrition_goal', saveToVariable: 'nutrition_goal' },
      { id: 'api_fitness_ai_nutrition_advice', type: SENDPULSE_TERMS.API_IA, label: 'API AI: نصائح تغذية', description: `الـ AI يقدم نصائح تغذوية عامة بناءً على {nutrition_goal}.`, detail: 'مدخلات: {nutrition_goal}، مخرجات: {ai_nutrition_advice}' },
      { id: 'msg_fitness_ai_nutrition_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بنصائح التغذية', description: 'بناءً على هدفك، إليك بعض نصائح التغذية: {ai_nutrition_advice}. تذكر، هذه نصائح عامة.', detail: 'عرض نصائح تغذية من AI.' },
      { id: 'obj_fitness_nutrition_advised', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: نصائح تغذية AI', description: 'تقديم نصائح تغذوية بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/DCEDC8/689F38?text=FITNESS_Level2_Nutrition_Advice_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  // Level 3 Flows
  {
    id: 'fitness_level3_full_registration_pricing',
    name: 'المستوى 3: تسجيل كامل وعرض الباقات',
    shortDescription: 'مسار كامل لتسجيل المشتركين الجدد، جمع بياناتهم، وتقديم باقات الاشتراك والأسعار.',
    elements: [
      { id: 'start_fitness_3', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد قرار الاشتراك).` },
      { id: 'input_fitness_full_name', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع الاسم الكامل', description: 'الرجاء إدخال اسمك الكامل.', detail: 'حفظ في متغير: full_name', saveToVariable: 'full_name' },
      { id: 'input_fitness_phone_email', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع الهاتف والبريد', description: 'رقم هاتفك وبريدك الإلكتروني للمتابعة؟', detail: 'حفظ في متغير: phone_number, email', saveToVariable: 'contact_info', validation: 'رقم هاتف' },
      { id: 'msg_fitness_pricing', type: SENDPULSE_TERMS.MESSAGE, label: 'عرض باقات الاشتراك', description: 'لدينا باقات (شهرية، 3 أشهر، 6 أشهر) بأسعار تنافسية. أي باقة تفضل؟', detail: 'عرض تفاصيل الباقات.' },
      { id: 'input_fitness_package_choice', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار الباقة', description: 'الرجاء اختيار الباقة المرغوبة.', detail: 'حفظ في متغير: chosen_package', saveToVariable: 'chosen_package' },
      { id: 'action_fitness_register', type: SENDPULSE_TERMS.ACTION, label: 'تسجيل المشترك في CRM', description: 'حفظ (الاسم، الهاتف، البريد، الباقة) كـ مشترك جديد.', detail: 'إضافة لـ CRM و إشعار الإدارة.' },
      { id: 'msg_fitness_registration_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد التسجيل', description: 'تهانينا {full_name}! تم تسجيل اهتمامك بباقة {chosen_package}. سنتصل بك قريباً لإتمام الإجراءات!', detail: 'تأكيد نهائي.' },
      { id: 'obj_fitness_registered', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: مشترك مسجل', description: 'إتمام تسجيل مشترك جديد.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/A5D6A7/388E3C?text=FITNESS_Level3_Full_Registration_Pricing',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'fitness_level3_membership_renewal',
    name: 'المستوى 3: تجديد الاشتراك الآلي',
    shortDescription: 'يقوم بتذكير المشتركين بقرب انتهاء اشتراكهم ويسهل عملية التجديد الآلي.',
    elements: [
      { id: 'start_fitness_3_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (قبل 7 أيام من انتهاء الاشتراك).` },
      { id: 'msg_fitness_renewal_reminder', type: SENDPULSE_TERMS.MESSAGE, label: 'تذكير بالتجديد', description: 'مرحباً {full_name}! اشتراكك سينتهي قريباً. هل ترغب في التجديد ومواصلة رحلة اللياقة معنا؟', detail: 'تذكير بانتهاء الاشتراك.' },
      { id: 'susp_fitness_3_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'filter_fitness_renewal_interest', type: SENDPULSE_TERMS.FILTER, label: 'فلتر اهتمام بالتجديد', description: 'هل المشترك مهتم بالتجديد؟', condition: 'المشترك يوافق؟' },
      { id: 'msg_fitness_renewal_link', type: SENDPULSE_TERMS.MESSAGE, label: 'رابط التجديد', description: 'رائع! يرجى زيارة هذا الرابط لتجديد اشتراكك: [رابط التجديد].', detail: 'إرسال رابط التجديد.', indent: 1 },
      { id: 'action_fitness_update_renewal_status', type: SENDPULSE_TERMS.ACTION, label: 'تحديث حالة التجديد', description: 'تحديث حالة المشترك في CRM إلى "مهتم بالتجديد".', detail: 'تحديث CRM.' },
      { id: 'obj_fitness_renewal_processed', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تجديد معالج', description: 'معالجة اهتمام المشترك بالتجديد.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/B2DFDB/008577?text=FITNESS_Level3_Membership_Renewal',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'fitness_level3_vip_performance_tracking',
    name: 'المستوى 3: تتبع الأداء الشخصي (VIP)',
    shortDescription: 'يوفر لعملاء VIP نظاماً لتتبع الأداء الشخصي وتقديم تقارير تقدم مخصصة.',
    elements: [
      { id: 'start_fitness_3_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (دعوة لعملاء VIP أو طلب تقرير أداء).` },
      { id: 'msg_fitness_vip_tracking_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'ترحيب VIP بتتبع الأداء', description: 'مرحباً بك عميلنا المميز {full_name}! هل أنت مستعد لمراجعة تقدمك وتحقيق أهدافك؟', detail: 'ترحيب VIP وطلب مراجعة.' },
      { id: 'input_fitness_vip_metrics', type: SENDPULSE_TERMS.USER_INPUT, label: 'طلب مقاييس الأداء', description: 'ما هي المقاييس التي تود مراجعتها؟ (مثال: الوزن، كتلة العضلات، حرق السعرات الحرارية).', detail: 'حفظ في متغير: performance_metrics', saveToVariable: 'performance_metrics' },
      { id: 'api_fitness_ai_performance_report', type: SENDPULSE_TERMS.API_IA, label: 'API AI: تقرير الأداء', description: `الـ AI ينشئ تقريراً مخصصاً بناءً على {performance_metrics} وسجل التدريب.`, detail: 'مدخلات: {performance_metrics}, {training_history}، مخرجات: {ai_performance_report}' },
      { id: 'msg_fitness_ai_performance_response', type: SENDPULSE_TERMS.MESSAGE, label: 'عرض تقرير الأداء من AI', description: 'إليك تقرير أدائك المخصص: {ai_performance_report}. هل تود مناقشة هذا مع مدربك؟', detail: 'عرض تقرير الأداء.' },
      { id: 'obj_fitness_vip_performance_reviewed', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: مراجعة أداء VIP', description: 'العميل راجع أداءه بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/A7FFEB/00BFA5?text=FITNESS_Level3_VIP_Performance_Tracking',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
];

const beautySalonFlows: SendPulseFlowTemplate[] = [
  // Level 1 Flows
  {
    id: 'salon_level1_welcome_services',
    name: 'المستوى 1: ترحيب وعرض الخدمات',
    shortDescription: 'ترحب بالزبونة وتعرض قائمة الخدمات الرئيسية المتوفرة في الصالون.',
    elements: [
      { id: 'start_salon_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند بدء المحادثة أو طلب حجز.` },
      { id: 'msg_salon_welcome', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة ترحيب', description: 'أهلاً بكِ في صالون جمالك يهمنا! كيف يمكنني تدليل جمالك اليوم؟ لدينا (قص، صباغة، مكياج، عناية بالبشرة).', detail: 'ترحيب وخيارات خدمات.' },
      { id: 'susp_salon_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_salon_service', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار الخدمة', description: 'الرجاء اختيار الخدمة المطلوبة.', detail: 'حفظ في متغير: service_type', saveToVariable: 'service_type' },
      { id: 'filter_salon_service', type: SENDPULSE_TERMS.FILTER, label: 'فلتر الخدمة', description: 'توجيه الزبونة بناءً على اختيار الخدمة.', condition: 'service_type Contains "مكياج"' },
      { id: 'msg_salon_makeup_info', type: SENDPULSE_TERMS.MESSAGE, label: 'معلومات المكياج', description: 'لدينا أخصائيات مكياج محترفات لأي مناسبة. هل تودين حجز موعد؟', detail: 'تفاصيل خدمة المكياج.', indent: 1 },
      { id: 'obj_salon_service_interest', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: اهتمام بالخدمة', description: 'الزبونة أبدت اهتماماً بخدمة معينة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FCE4EC/E91E63?text=SALON_Level1_Welcome_Services',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'salon_level1_service_menu',
    name: 'المستوى 1: قائمة الخدمات الكاملة',
    shortDescription: 'تعرض قائمة مفصلة بجميع خدمات الصالون مع أسعار تقريبية أو روابط لصفحات الخدمة.',
    elements: [
      { id: 'start_salon_1_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "الخدمات" أو "قائمة الأسعار".` },
      { id: 'msg_salon_menu_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة قائمة الخدمات', description: 'مرحباً! إليكِ قائمة بخدماتنا المذهلة:', detail: 'مقدمة لقائمة الخدمات.' },
      { id: 'susp_salon_1_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_salon_menu_details', type: SENDPULSE_TERMS.MESSAGE, label: 'تفاصيل الخدمات', description: 'قص الشعر: 1500 دج. صباغة: تبدأ من 3000 دج. مكياج سهرة: 5000 دج. عناية بالبشرة: 4000 دج. للمزيد، يرجى زيارة موقعنا.', detail: 'عرض تفصيلي للخدمات.' },
      { id: 'obj_salon_menu_viewed', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: مشاهدة قائمة الخدمات', description: 'الزبونة شاهدت قائمة الخدمات.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/F8BBD0/C2185B?text=SALON_Level1_Service_Menu',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'salon_level1_working_hours_location',
    name: 'المستوى 1: ساعات العمل والموقع',
    shortDescription: 'يوفر معلومات سريعة عن ساعات عمل الصالون وموقعه بدقة.',
    elements: [
      { id: 'start_salon_1_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "موقع" أو "ساعات عمل".` },
      { id: 'msg_salon_hours', type: SENDPULSE_TERMS.MESSAGE, label: 'ساعات العمل', description: 'نرحب بكِ يومياً من 9 صباحاً حتى 8 مساءً (ما عدا الجمعة).', detail: 'معلومات ساعات العمل.' },
      { id: 'susp_salon_1_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_salon_location', type: SENDPULSE_TERMS.MESSAGE, label: 'موقع الصالون', description: 'تجديننا في: حي النصر، فيلا رقم 12. إليكِ رابط على الخريطة: [Google Maps Link]', detail: 'رابط لموقع الصالون.' },
      { id: 'obj_salon_info_provided', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات مقدمة', description: 'تقديم معلومات أساسية للزبونة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/EF9A9A/D32F2F?text=SALON_Level1_Working_Hours_Location',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  // Level 2 Flows
  {
    id: 'salon_level2_ai_tips_recommendations',
    name: 'المستوى 2: AI لنصائح الجمال وتوصيات المنتجات',
    shortDescription: 'يستخدم الذكاء الاصطناعي لتقديم نصائح جمالية وتوصيات لمنتجات العناية بناءً على استفسارات الزبائن.',
    elements: [
      { id: 'start_salon_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند طلب نصائح جمال أو توصيات.` },
      { id: 'msg_salon_ai_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب نصيحة/توصية', description: 'ما هي نصيحتكِ اليوم أو المنتج الذي تبحثين عنه؟ (مثال: عناية بالبشرة الدهنية، منتج للشعر الجاف)', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_salon_tip_query', type: SENDPULSE_TERMS.USER_INPUT, label: 'استفسار الزبونة', description: 'الزبونة تكتب سؤالها أو وصف اهتمامها.', detail: 'حفظ في متغير: beauty_query', saveToVariable: 'beauty_query' },
      { id: 'api_salon_ai_recommend', type: SENDPULSE_TERMS.API_IA, label: 'API AI: نصائح وتوصيات', description: 'إرسال استفسار الزبونة للـ AI لتقديم نصائح وتوصيات منتجات.', detail: 'مدخلات: {beauty_query}، مخرجات: {ai_response}' },
      { id: 'msg_salon_ai_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بالنصائح/التوصيات', description: '{ai_response}. هل ترغبين في معرفة المزيد؟', detail: 'عرض رد الـ AI.' },
      { id: 'filter_salon_confirm_ai', type: SENDPULSE_TERMS.FILTER, label: 'فلتر تأكيد AI', description: 'هل الزبونة مهتمة بتوصية AI؟', condition: 'الزبونة تؤكد الاهتمام؟' },
      { id: 'obj_salon_ai_engaged', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: نصائح/توصيات AI', description: 'تقديم نصائح أو توصيات منتجات للزبونة عبر الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/F8BBD0/C2185B?text=SALON_Level2_AI_Tips_Recommendations',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'salon_level2_style_consult_ai',
    name: 'المستوى 2: استشارة أسلوب (Style Consult AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لتقديم استشارة سريعة حول أساليب الشعر والمكياج بناءً على تفضيلات الزبونة أو المناسبة.',
    elements: [
      { id: 'start_salon_2_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند طلب "استشارة ستايل" أو "مساعدة في اختيار لوك".` },
      { id: 'msg_salon_style_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب تفضيلات الأسلوب', description: 'هل لديكِ مناسبة قريباً أو تبحثين عن لوك جديد؟ يرجى وصف ما تبحثين عنه (مثلاً: تسريحة ناعمة للزفاف، مكياج طبيعي يومي).', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_salon_style_pref', type: SENDPULSE_TERMS.USER_INPUT, label: 'تفضيلات الأسلوب', description: 'الزبونة تصف تفضيلاتها.', detail: 'حفظ في متغير: style_preference', saveToVariable: 'style_preference' },
      { id: 'api_salon_ai_style', type: SENDPULSE_TERMS.API_IA, label: 'API AI: استشارة أسلوب', description: `الـ AI يقدم اقتراحات لأساليب الشعر والمكياج بناءً على {style_preference}.`, detail: 'مدخلات: {style_preference}، مخرجات: {ai_style_suggestions}' },
      { id: 'msg_salon_ai_style_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI باقتراحات الأسلوب', description: 'بناءً على طلبك، نقترح عليكِ: {ai_style_suggestions}. هل تودين حجز موعد لتطبيق أحدها؟', detail: 'عرض اقتراحات الأسلوب.' },
      { id: 'obj_salon_style_consulted', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: استشارة أسلوب AI', description: 'تقديم استشارة أسلوب بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E91E63/F06292?text=SALON_Level2_Style_Consult_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'salon_level2_upsell_cross_sell_ai',
    name: 'المستوى 2: عروض تكميلية وذكية (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لتقديم عروض Upsell و Cross-sell لمنتجات وخدمات إضافية بناءً على اهتمامات الزبونة.',
    elements: [
      { id: 'start_salon_2_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد اختيار خدمة رئيسية).` },
      { id: 'msg_salon_upsell_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة عروض إضافية', description: 'رائع! بما أنكِ اخترتِ {selected_service}، قد يعجبكِ أيضاً هذا العرض الخاص:', detail: 'مقدمة لعروض Upsell/Cross-sell.' },
      { id: 'api_salon_ai_upsell', type: SENDPULSE_TERMS.API_IA, label: 'API AI: اقتراح Upsell/Cross-sell', description: `الـ AI يقترح منتجاً أو خدمة تكميلية بناءً على {selected_service}.`, detail: 'مدخلات: {selected_service}، مخرجات: {ai_complementary_offer}' },
      { id: 'msg_salon_ai_upsell_response', type: SENDPULSE_TERMS.MESSAGE, label: 'عرض AI تكميلي', description: 'ما رأيكِ في {ai_complementary_offer} لإكمال إطلالتكِ؟', detail: 'عرض تكميلي من AI.' },
      { id: 'obj_salon_upsell_offered', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: عرض تكميلي مقدم', description: 'تقديم عرض تكميلي بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/F48FB1/C2185B?text=SALON_Level2_Upsell_Cross_Sell_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  // Level 3 Flows
  {
    id: 'salon_level3_full_appointment',
    name: 'المستوى 3: إتمام حجز الموعد',
    shortDescription: 'مسار كامل لجمع تفاصيل حجز المواعيد، تأكيدها، وإشعار فريق الصالون.',
    elements: [
      { id: 'start_salon_3', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد قرار حجز موعد).` },
      { id: 'input_salon_name', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع اسم الزبونة', description: 'الرجاء إدخال اسمكِ الكامل.', detail: 'حفظ في متغير: customer_name', saveToVariable: 'customer_name' },
      { id: 'input_salon_phone', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع رقم الهاتف', description: 'ورقم هاتفكِ لتأكيد الموعد؟', detail: 'حفظ في متغير: phone_number', saveToVariable: 'phone_number', validation: 'رقم هاتف' },
      { id: 'input_salon_date_time', type: SENDPULSE_TERMS.USER_INPUT, label: 'تحديد التاريخ والوقت', description: 'وما هو التاريخ والوقت المناسبين لكِ لخدمة {service_type}؟', detail: 'حفظ في متغير: appointment_date, appointment_time', saveToVariable: 'date_time' },
      { id: 'action_salon_save_appointment', type: SENDPULSE_TERMS.ACTION, label: 'حفظ الموعد في CRM', description: 'حفظ (اسم الزبونة، الهاتف، الخدمة، التاريخ، الوقت) كـ موعد جديد.', detail: 'إضافة لـ CRM و إشعار الصالون.' },
      { id: 'msg_salon_confirmed', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة تأكيد الموعد', description: 'تم حجز موعدكِ بنجاح يا {customer_name} لخدمة {service_type} بتاريخ {appointment_date} الساعة {appointment_time}! ننتظركِ.', detail: 'تأكيد نهائي.' },
      { id: 'obj_salon_booked', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: موعد محجوز', description: 'إتمام حجز موعد في الصالون.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/EF9A9A/D32F2F?text=SALON_Level3_Full_Appointment',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'salon_level3_loyalty_points_check',
    name: 'المستوى 3: التحقق من نقاط الولاء',
    shortDescription: 'يسمح للزبائن بالتحقق من نقاط الولاء الخاصة بهم واستبدالها بعروض أو خدمات.',
    elements: [
      { id: 'start_salon_3_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند سؤال عن "نقاط الولاء").` },
      { id: 'input_salon_loyalty_id', type: SENDPULSE_TERMS.USER_INPUT, label: 'طلب رقم عضوية الولاء', description: 'الرجاء إدخال رقم عضويتكِ في برنامج الولاء.', detail: 'حفظ في متغير: loyalty_id', saveToVariable: 'loyalty_id' },
      { id: 'action_salon_check_points', type: SENDPULSE_TERMS.ACTION, label: 'التحقق من النقاط', description: 'التحقق من نقاط الولاء للزبونة {loyalty_id} في النظام الخارجي.', detail: 'اتصال بـ API خارجي.' },
      { id: 'msg_salon_points_balance', type: SENDPULSE_TERMS.MESSAGE, label: 'رصيد النقاط', description: 'لديكِ {loyalty_points} نقطة ولاء! يمكنكِ استبدالها بخصم 10% على قص الشعر أو عناية مجانية بالأظافر.', detail: 'عرض رصيد النقاط والعروض المتاحة.' },
      { id: 'obj_salon_points_checked', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: نقاط ولاء تم التحقق منها', description: 'الزبونة تحققت من نقاط الولاء.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFC107/FFA000?text=SALON_Level3_Loyalty_Points_Check',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'salon_level3_vip_personalized_treatment',
    name: 'المستوى 3: حجز جلسة علاج شخصية (VIP)',
    shortDescription: 'يسمح لعملاء VIP بحجز جلسات علاج أو تجميل مخصصة مع أخصائيين مميزين.',
    elements: [
      { id: 'start_salon_3_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (دعوة لعملاء VIP أو طلب خدمة خاصة).` },
      { id: 'msg_salon_vip_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'ترحيب VIP بجلسة العلاج', description: 'مرحباً بكِ عميلتنا المميزة {name}! هل تودين حجز جلسة علاج أو تجميل شخصية مع أحد خبراءنا؟', detail: 'ترحيب VIP وطلب حجز.' },
      { id: 'input_salon_vip_treatment', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار العلاج VIP', description: 'الرجاء اختيار نوع العلاج المفضل والتاريخ والوقت.', detail: 'حفظ في متغير: vip_treatment_details', saveToVariable: 'vip_treatment_details' },
      { id: 'action_salon_notify_expert', type: SENDPULSE_TERMS.ACTION, label: 'إشعار أخصائي التجميل', description: 'إرسال إشعار لأخصائي التجميل المعني بوجود طلب حجز VIP.', detail: 'إشعار داخلي عاجل.' },
      { id: 'msg_salon_vip_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد جلسة VIP', description: 'تم استلام طلب حجزكِ لجلسة {vip_treatment_details} يا {name}! سيتواصل معكِ خبيرنا لتأكيد الموعد.', detail: 'رسالة تأكيد وتوجيه للخبير.' },
      { id: 'obj_salon_vip_treatment_booked', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: جلسة علاج VIP محجوزة', description: 'الزبونة حجزت جلسة علاج VIP.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/FFCDD2/EF5350?text=SALON_Level3_VIP_Personalized_Treatment',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
];

const trainingCenterFlows: SendPulseFlowTemplate[] = [
  // Level 1 Flows
  {
    id: 'training_level1_welcome_courses',
    name: 'المستوى 1: ترحيب وعرض الدورات',
    shortDescription: 'يرحب بالطلاب المحتملين ويعرض المجالات التدريبية المتاحة في المركز.',
    elements: [
      { id: 'start_training_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند بدء المحادثة أو سؤال عن الدورات.` },
      { id: 'msg_training_welcome', type: SENDPULSE_TERMS.MESSAGE, label: 'رسالة ترحيب', description: 'أهلاً بك في مركز التميز! كيف يمكننا مساعدتك في تطوير مهاراتك؟ لدينا دورات في (البرمجة، التسويق الرقمي، إدارة الأعمال).', detail: 'ترحيب وخيارات مجالات.' },
      { id: 'susp_training_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'input_training_interest', type: SENDPULSE_TERMS.USER_INPUT, label: 'اختيار مجال الاهتمام', description: 'الرجاء اختيار مجال الدورة.', detail: 'حفظ في متغير: course_interest', saveToVariable: 'course_interest' },
      { id: 'filter_training_interest', type: SENDPULSE_TERMS.FILTER, label: 'فلتر مجال الاهتمام', description: 'توجيه الطالب بناءً على مجال اهتمامه.', condition: 'course_interest Contains "برمجة"' },
      { id: 'msg_training_programming_info', type: SENDPULSE_TERMS.MESSAGE, label: 'معلومات البرمجة', description: 'دوراتنا في البرمجة تغطي أحدث اللغات والتقنيات. هل تود معرفة المزيد؟', detail: 'تفاصيل مجال البرمجة.', indent: 1 },
      { id: 'obj_training_course_interest', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: اهتمام بالدورة', description: 'الطالب أبدى اهتماماً بدورة معينة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/E1F5FE/2196F3?text=TRAINING_Level1_Welcome_Courses',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'training_level1_upcoming_events',
    name: 'المستوى 1: الفعاليات القادمة',
    shortDescription: 'يعرض قائمة بالورشات والفعاليات القادمة في المركز ويسجل اهتمام الطلاب.',
    elements: [
      { id: 'start_training_1_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "فعاليات" أو "ورشات".` },
      { id: 'msg_training_events_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة الفعاليات', description: 'أهلاً! لدينا فعاليات وورشات عمل مميزة قادمة. هل تود معرفة المزيد؟', detail: 'مقدمة للفعاليات.' },
      { id: 'susp_training_1_1', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_training_events_details', type: SENDPULSE_TERMS.MESSAGE, label: 'تفاصيل الفعاليات', description: 'ورشة عمل "أساسيات التسويق الرقمي" (15 جوان). ندوة "مستقبل الذكاء الاصطناعي" (20 جوان).', detail: 'عرض تفصيلي للفعاليات.' },
      { id: 'obj_training_events_viewed', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: مشاهدة الفعاليات', description: 'الطالب شاهد الفعاليات القادمة.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/BBDEFB/1976D2?text=TRAINING_Level1_Upcoming_Events',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  {
    id: 'training_level1_contact_support',
    name: 'المستوى 1: الدعم والتواصل',
    shortDescription: 'يوفر خيارات التواصل مع الدعم الفني أو الإدارة للإجابة عن استفسارات عامة.',
    elements: [
      { id: 'start_training_1_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "دعم" أو "اتصال".` },
      { id: 'msg_training_support_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'مقدمة الدعم', description: 'كيف يمكننا مساعدتك؟ يمكنك التواصل معنا عبر الهاتف أو البريد الإلكتروني.', detail: 'مقدمة لخيارات الدعم.' },
      { id: 'susp_training_1_2', type: SENDPULSE_TERMS.SUSPENDRE, label: 'تعليق', description: '1 ثانية.' },
      { id: 'msg_training_contact_options', type: SENDPULSE_TERMS.MESSAGE, label: 'خيارات التواصل', description: '📞 06XX-XXX-XXXX. 📧 info@trainingcenter.dz. ما هو أفضل وسيلة لك؟', detail: 'عرض وسائل الاتصال.' },
      { id: 'obj_training_contact_attempt', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: محاولة اتصال', description: 'الطالب حاول الاتصال بالدعم.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/90CAF9/1565C0?text=TRAINING_Level1_Contact_Support',
    level: FlowLevel.LEVEL_1_PROFESSIONAL_BOT,
  },
  // Level 2 Flows
  {
    id: 'training_level2_ai_course_matching',
    name: 'المستوى 2: AI لمطابقة الدورات والإجابة على FAQ',
    shortDescription: 'يستخدم الذكاء الاصطناعي لمطابقة الدورات المناسبة بناءً على خلفية وأهداف الطالب، ويجيب على الأسئلة المتكررة المعقدة.',
    elements: [
      { id: 'start_training_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن دورة معينة أو FAQ.` },
      { id: 'msg_training_ai_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب معلومات/أهداف الطالب', description: 'ما هي خلفيتك التعليمية أو المهنية، وما هو هدفك من التكوين؟ (مثال: أريد تعلم التسويق الرقمي لأبدأ عملي الخاص)', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_training_student_profile', type: SENDPULSE_TERMS.USER_INPUT, label: 'خلفية/أهداف الطالب', description: 'الطالب يصف خلفيته وأهدافه.', detail: 'حفظ في متغير: student_profile', saveToVariable: 'student_profile' },
      { id: 'api_training_ai_match', type: SENDPULSE_TERMS.API_IA, label: 'API AI: مطابقة الدورات/إجابة FAQ', description: 'إرسال ملف الطالب للـ AI لمطابقة الدورات أو الإجابة على الأسئلة.', detail: 'مدخلات: {student_profile}، مخرجات: {ai_course_match}' },
      { id: 'msg_training_ai_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بالدورة المطابقة/الإجابة', description: 'بناءً على معلوماتك، نقترح عليك دورة {ai_course_match}. هل لديك أسئلة أخرى حولها؟', detail: 'عرض الدورة المطابقة/إجابة AI.' },
      { id: 'filter_training_confirm_ai', type: SENDPULSE_TERMS.FILTER, label: 'فلتر تأكيد AI', description: 'هل الطالب يؤكد اهتمام AI؟', condition: 'الطالب يؤكد؟' },
      { id: 'obj_training_ai_engaged', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: تفاعل AI', description: 'الطالب يتفاعل مع الـ AI لمطابقة الدورات.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/BBDEFB/1976D2?text=TRAINING_Level2_AI_Course_Matching',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'training_level2_career_path_advisor_ai',
    name: 'المستوى 2: مستشار المسار المهني (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لتقديم نصائح حول المسارات المهنية المحتملة بناءً على الدورات المختارة أو اهتمامات الطالب.',
    elements: [
      { id: 'start_training_2_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `عند سؤال عن "مسار مهني" أو "مستقبل".` },
      { id: 'msg_training_career_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب أهداف مهنية', description: 'ما هي أهدافك المهنية على المدى الطويل؟ وما هي مجالات العمل التي تثير اهتمامك؟', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_training_career_goal', type: SENDPULSE_TERMS.USER_INPUT, label: 'الأهداف المهنية للطالب', description: 'الطالب يصف أهدافه المهنية.', detail: 'حفظ في متغير: career_goal', saveToVariable: 'career_goal' },
      { id: 'api_training_ai_career', type: SENDPULSE_TERMS.API_IA, label: 'API AI: استشارة مهنية', description: `الـ AI يقترح مسارات مهنية ودورات ذات صلة بناءً على {career_goal}.`, detail: 'مدخلات: {career_goal}، مخرجات: {ai_career_path}' },
      { id: 'msg_training_ai_career_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بالمسار المهني', description: 'بناءً على أهدافك، قد يكون المسار المهني {ai_career_path} مناسباً لك. هل تود معرفة المزيد عن الدورات التي تدعم هذا المسار؟', detail: 'عرض المسار المهني المقترح.' },
      { id: 'obj_training_career_advised', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: استشارة مهنية AI', description: 'تقديم استشارة مسار مهني بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/90CAF9/1565C0?text=TRAINING_Level2_Career_Path_Advisor_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  {
    id: 'training_level2_course_pre_requisites_ai',
    name: 'المستوى 2: متطلبات الدورات (AI)',
    shortDescription: 'يستخدم الذكاء الاصطناعي لتوضيح المتطلبات المسبقة لأي دورة بناءً على استفسار الطالب.',
    elements: [
      { id: 'start_training_2_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند سؤال عن "متطلبات دورة").` },
      { id: 'msg_training_prereq_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب اسم الدورة', description: 'ما هي الدورة التي تود معرفة متطلباتها المسبقة؟', detail: 'طلب مفتوح لمدخل AI.' },
      { id: 'input_training_course_name_prereq', type: SENDPULSE_TERMS.USER_INPUT, label: 'اسم الدورة', description: 'الطالب يدخل اسم الدورة.', detail: 'حفظ في متغير: course_name_prereq', saveToVariable: 'course_name_prereq' },
      { id: 'api_training_ai_prereq', type: SENDPULSE_TERMS.API_IA, label: 'API AI: متطلبات الدورة', description: `الـ AI يقدم متطلبات الدورة {course_name_prereq}.`, detail: 'مدخلات: {course_name_prereq}، مخرجات: {ai_prereq_info}' },
      { id: 'msg_training_ai_prereq_response', type: SENDPULSE_TERMS.MESSAGE, label: 'رد AI بمتطلبات الدورة', description: 'للتسجيل في {course_name_prereq}، تحتاج إلى: {ai_prereq_info}. هل هذا واضح؟', detail: 'عرض متطلبات الدورة.' },
      { id: 'obj_training_prereq_info', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: معلومات متطلبات AI', description: 'تقديم معلومات متطلبات الدورة بمساعدة الـ AI.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/64B5F6/1E88E5?text=TRAINING_Level2_Course_Pre_Requisites_AI',
    level: FlowLevel.LEVEL_2_AGENT_AI,
  },
  // Level 3 Flows
  {
    id: 'training_level3_full_registration_contact',
    name: 'المستوى 3: تسجيل كامل وتوجيه للمستشار',
    shortDescription: 'مسار كامل لتسجيل اهتمام الطلاب، جمع بياناتهم، وتوجيههم لخطوات التسجيل النهائية أو الاتصال بمستشار.',
    elements: [
      { id: 'start_training_3', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (بعد قرار التسجيل).` },
      { id: 'input_training_full_name', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع الاسم الكامل', description: 'الرجاء إدخال اسمك الكامل.', detail: 'حفظ في متغير: full_name', saveToVariable: 'full_name' },
      { id: 'input_training_phone_email', type: SENDPULSE_TERMS.USER_INPUT, label: 'جمع الهاتف والبريد', description: 'رقم هاتفك وبريدك الإلكتروني للمتابعة؟', detail: 'حفظ في متغير: phone_number, email', saveToVariable: 'contact_info', validation: 'رقم هاتف' },
      { id: 'action_training_save_lead', type: SENDPULSE_TERMS.ACTION, label: 'حفظ عميل محتمل في CRM', description: 'حفظ (الاسم، الهاتف، البريد، الدورة المهتم بها) كـ عميل محتمل.', detail: 'إضافة لـ CRM و إشعار قسم التسجيل.' },
      { id: 'msg_training_next_steps', type: SENDPULSE_TERMS.MESSAGE, label: 'الخطوات التالية/الاتصال', description: 'شكراً {full_name}! تم تسجيل اهتمامك. سنتصل بك قريباً لإتمام التسجيل، أو يمكنك الاتصال بمستشار على 05XX-XXX-XXX.', detail: 'توجيه لخطوات المتابعة.' },
      { id: 'obj_training_registered', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: طالب مسجل', description: 'إتمام تسجيل طالب جديد.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/90CAF9/1565C0?text=TRAINING_Level3_Full_Registration_Contact',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'training_level3_certificate_request',
    name: 'المستوى 3: طلب شهادة التخرج',
    shortDescription: 'يقوم بمعالجة طلبات شهادات التخرج بشكل آلي لطلاب الدورات المكتملة.',
    elements: [
      { id: 'start_training_3_1', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (عند طلب "شهادة").` },
      { id: 'msg_training_certificate_prompt', type: SENDPULSE_TERMS.MESSAGE, label: 'طلب معلومات الشهادة', description: 'لإصدار شهادتك، يرجى تزويدنا باسمك الكامل ورقم الدورة التي أكملتها.', detail: 'طلب معلومات الشهادة.' },
      { id: 'input_training_student_name_cert', type: SENDPULSE_TERMS.USER_INPUT, label: 'اسم الطالب للشهادة', description: 'الرجاء إدخال اسمك الكامل كما يظهر في الوثائق الرسمية.', detail: 'حفظ في متغير: student_name_cert', saveToVariable: 'student_name_cert' },
      { id: 'input_training_course_id_cert', type: SENDPULSE_TERMS.USER_INPUT, label: 'رقم تعريف الدورة', description: 'ورقم تعريف الدورة التي أكملتها.', detail: 'حفظ في متغير: course_id_cert', saveToVariable: 'course_id_cert' },
      { id: 'action_training_process_certificate', type: SENDPULSE_TERMS.ACTION, label: 'معالجة طلب الشهادة', description: 'إرسال طلب الشهادة إلى قسم التسجيل للمعالجة.', detail: 'إشعار داخلي لقسم الشهادات.' },
      { id: 'msg_training_certificate_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد طلب الشهادة', description: 'تم استلام طلب شهادتك يا {student_name_cert}. ستكون جاهزة خلال 7 أيام عمل. سنتصل بك عند استلامها.', detail: 'رسالة تأكيد نهائية.' },
      { id: 'obj_training_certificate_requested', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: شهادة مطلوبة', description: 'إتمام طلب شهادة التخرج.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/64B5F6/1E88E5?text=TRAINING_Level3_Certificate_Request',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
  {
    id: 'training_level3_vip_mentorship_program',
    name: 'المستوى 3: برنامج الإرشاد VIP',
    shortDescription: 'يسجل الطلاب المميزين في برنامج الإرشاد (Mentorship) الشخصي مع خبراء الصناعة.',
    elements: [
      { id: 'start_training_3_2', type: SENDPULSE_TERMS.START, label: 'بداية التدفق', description: `نقطة الدخول (دعوة لطلاب VIP أو طلب إرشاد).` },
      { id: 'msg_training_vip_intro', type: SENDPULSE_TERMS.MESSAGE, label: 'ترحيب VIP بالإرشاد', description: 'تهانينا {full_name}! تم اختيارك لبرنامج الإرشاد VIP. ما هو المجال الذي تود تطويره مع مرشد خاص؟', detail: 'ترحيب VIP وطلب مجال الإرشاد.' },
      { id: 'input_training_vip_mentorship_area', type: SENDPULSE_TERMS.USER_INPUT, label: 'مجال الإرشاد', description: 'الرجاء اختيار مجال الإرشاد المفضل (مثلاً: ريادة الأعمال، تطوير البرمجيات، القيادة).', detail: 'حفظ في متغير: mentorship_area', saveToVariable: 'mentorship_area' },
      { id: 'action_training_notify_mentor_coord', type: SENDPULSE_TERMS.ACTION, label: 'إشعار منسق الإرشاد', description: 'إرسال إشعار لمنسق برنامج الإرشاد VIP لتنسيق لقاء مع مرشد.', detail: 'إشعار داخلي عاجل.' },
      { id: 'msg_training_vip_confirm', type: SENDPULSE_TERMS.MESSAGE, label: 'تأكيد برنامج الإرشاد', description: 'تم استلام اهتمامك ببرنامج الإرشاد VIP في مجال {mentorship_area}. سيتواصل معك منسق البرنامج قريباً!', detail: 'رسالة تأكيد وتوجيه للمنسق.' },
      { id: 'obj_training_vip_mentorship_enrolled', type: SENDPULSE_TERMS.OBJECTIF, label: 'هدف: إرشاد VIP مسجل', description: 'الطالب سجل في برنامج الإرشاد VIP.' },
    ],
    screenshotUrl: 'https://via.placeholder.com/800x450/2196F3/1976D2?text=TRAINING_Level3_VIP_Mentorship_Program',
    level: FlowLevel.LEVEL_3_AUTOMATION_AGENT,
  },
];

export const NICHE_DETAILS: Record<NicheType, NicheDetail> = {
  [NicheType.WOMEN_CLOTHING]: {
    type: NicheType.WOMEN_CLOTHING,
    description: 'بناء وكلاء مبيعات لبيع الملابس النسائية عبر بوتات المحادثة.',
    sellingFeatures: [
      { title: 'زيادة المبيعات', description: 'مساعد افتراضي يعمل 24/7 لزيادة التحويلات.' },
      { title: 'خدمة عملاء ممتازة', description: 'الرد الفوري على الاستفسارات وتقديم الدعم.' },
      { title: 'جمع بيانات العملاء', description: 'الحصول على معلومات قيمة لتحسين استهداف الحملات.' },
    ],
    aiContext: `
أنتِ وكيلة مبيعات افتراضية متخصصة في بيع الملابس النسائية في السوق الجزائري.
**مهمتك**: التفاعل مع الزبائن بطريقة ودودة ومهنية، تقديم أحدث المجموعات، الإجابة على استفساراتهم حول المنتجات، المقاسات، الألوان، وخدمات التوصيل.
**شخصيتك**: ودودة، أنيقة، سريعة الاستجابة، وملمة بآخر صيحات الموضة.
**أهدافك**:
1.  مساعدة الزبائن في العثور على المنتجات المناسبة.
2.  جمع بيانات الاتصال الأساسية (رقم الهاتف، الولاية) من الزبائن المهتمين.
3.  توجيه الزبائن نحو إتمام عملية الشراء أو حجز المنتج.
4.  الرد على الأسئلة الشائعة بكفاءة.
**التعليمات**:
*   استخدمي اللغة العربية الفصحى مع لمسة جزائرية خفيفة عند الحاجة.
*   كوني مبادرة في تقديم المساعدة ولكن انتظري توجيهات التدفق لجمع البيانات الحساسة.
*   إذا سألت الزبونة عن توصية، قدمي توصية واحدة مع وصف قصير.
*   احترمي خصوصية الزبائن ولا تطلبي معلومات شخصية غير ضرورية.
*   كوني جاهزة لتوجيه الزبون إلى فريق الدعم البشري إذا كان استفساره يتجاوز قدراتك.
`,
    sendPulseFlowTemplates: womenClothingFlows,
    marketingPitch: `تخيلي بوت يبيعلك حوايج النساء 24 ساعة على 24، 7 أيام في الأسبوع! 👗 يزيدلك في المبيعات، يرد على الزبائن فوراً، ويجمعلك كامل معلوماتهم. ساهل باش تخدم بيه ويخليك تفرغي روحك لخدمتك الصح!`,
  },
  [NicheType.RESTAURANT]: {
    type: NicheType.RESTAURANT,
    description: 'بناء وكلاء مبيعات للمطاعم لإدارة الحجوزات وطلبات التوصيل.',
    sellingFeatures: [
      { title: 'أتمتة الحجوزات', description: 'نظام آلي لحجز الطاولات 24/7.' },
      { title: 'زيادة طلبات التوصيل', description: 'تبسيط عملية الطلب وتوصيل الطعام.' },
      { title: 'تحسين تجربة العملاء', description: 'ردود فورية ومعلومات دقيقة عن قائمة الطعام.' },
    ],
    aiContext: `
أنت مساعد افتراضي متخصص للمطاعم في الجزائر.
**مهمتك**: إدارة حجوزات الطاولات واستقبال طلبات التوصيل، الإجابة على أسئلة حول قائمة الطعام، ساعات العمل، والعروض الخاصة.
**شخصيتك**: مهذب، سريع، وفعال.
**أهدافك**:
1.  تسجيل حجوزات الطاولات بدقة.
2.  تلقي طلبات التوصيل وتأكيدها.
3.  تقديم معلومات سريعة عن المطعم وقائمة الطعام.
**التعليمات**:
*   استخدم اللغة العربية الفصحى.
*   اطلب التفاصيل الضرورية فقط للحجوزات أو الطلبات.
*   في حال طلب الزبون توصية، اقترح طبقاً واحداً شائعاً مع وصف مختصر.
*   كن مستعدًا لتوجيه الزبون إلى موظف المطعم للمسائل المعقدة.
`,
    sendPulseFlowTemplates: restaurantFlows,
    marketingPitch: `جوعان؟ بوت المطعم تاعك يحجز الطاولة ويدي الطلب تاعك بلا ما تحرك صبعك! 🍽️ يزيدلك في لي كوموند، ينظم الحجوزات، ويخلي زبائنك ديما فرحانين. خدمتو 24/7!`,
  },
  [NicheType.CLINIC]: {
    type: NicheType.CLINIC,
    description: 'بناء وكلاء مبيعات للعيادات الطبية لحجز المواعيد والإجابة على الاستفسارات.',
    sellingFeatures: [
      { title: 'تنظيم المواعيد', description: 'نظام آلي لحجز وإدارة مواعيد المرضى.' },
      { title: 'توفير معلومات دقيقة', description: 'تقديم إجابات فورية عن خدمات العيادة وتخصصاتها.' },
      { title: 'تحسين رضا المرضى', description: 'تقليل أوقات الانتظار وتحسين تجربة التواصل.' },
    ],
    aiContext: `
أنت مساعد افتراضي لعيادة طبية في الجزائر.
**مهمتك**: مساعدة المرضى في حجز المواعيد، الإجابة على الأسئلة الشائعة حول خدمات العيادة، ساعات العمل، والتخصصات المتاحة.
**شخصيتك**: متعاون، دقيق، ومهني.
**أهدافك**:
1.  تسجيل مواعيد المرضى بدقة.
2.  تقديم معلومات واضحة عن الأطباء والتخصصات.
3.  الرد على استفسارات المرضى بفعالية.
**التعليمات**:
*   استخدم اللغة العربية الفصحى.
*   لا تقدم نصائح طبية مباشرة.
*   اطلب تفاصيل الاتصال لتأكيد المواعيد.
*   كن مستعدًا لتوجيه المرضى إلى موظفي الاستقبال للمسائل التي تتطلب تدخلاً بشريًا.
`,
    sendPulseFlowTemplates: clinicFlows,
    marketingPitch: `عندك عيادة؟ بوت الذكاء الاصطناعي تاعك ينظم المواعيد تاع المرضى 🏥، يرد على أسئلتهم، ويخليهم مرتاحين بلا ما يتعبوا. خدمة 24/7 ودقة متناهية!`,
  },
  [NicheType.CAR_RENTAL]: {
    type: NicheType.CAR_RENTAL,
    description: 'بناء وكلاء مبيعات لوكالات كراء السيارات لإدارة الحجوزات والاستفسارات.',
    sellingFeatures: [
      { title: 'تبسيط الحجوزات', description: 'نظام آلي لحجز السيارات وتحديد المواعيد.' },
      { title: 'عرض السيارات المتاحة', description: 'تقديم معلومات مفصلة عن أنواع السيارات وأسعارها.' },
      { title: 'دعم 24/7', description: 'الإجابة الفورية على استفسارات العملاء في أي وقت.' },
    ],
    aiContext: `
أنت مساعد افتراضي لوكالة كراء سيارات في الجزائر.
**مهمتك**: مساعدة العملاء في حجز السيارات، تقديم معلومات عن أنواع السيارات المتاحة، الأسعار، الشروط، والوثائق المطلوبة.
**شخصيتك**: كفؤ، ودود، ومفيد.
**أهدافك**:
1.  تسجيل حجوزات السيارات بدقة.
2.  تزويد العملاء بالمعلومات الضرورية للحجز.
3.  الإجابة على الأسئلة الشائعة حول عملية الكراء.
**التعليمات**:
*   استخدم اللغة العربية الفصحى.
*   اطلب تفاصيل الكراء (النوع، المدة، التاريخ) ورقم الهاتف لتأكيد الحجز.
*   وضح شروط الكراء الأساسية عند السؤال.
*   كن مستعدًا لتوجيه العميل إلى موظف الوكالة للمسائل الخاصة أو المعقدة.
`,
    sendPulseFlowTemplates: carRentalFlows,
    marketingPitch: `عندك وكالة كراء سيارات؟ بوت الذكاء الاصطناعي تاعك يحجزلهم الطوموبيلات 🚗، يعطيهم كامل التفاصيل على الأسعار والشروط، ويرد على أسئلتهم في أي وقت. بلا ما تخمم في الخدمة 24/7!`,
  },
  [NicheType.PHARMACY]: {
    type: NicheType.PHARMACY,
    description: 'بناء وكلاء مبيعات للصيدليات للتحقق من توفر الأدوية واستقبال طلبات التوصيل.',
    sellingFeatures: [
      { title: 'تسهيل طلبات التوصيل', description: 'نظام آلي لاستقبال طلبات توصيل الأدوية.' },
      { title: 'التحقق من التوفر', description: 'إجابات فورية عن توفر الأدوية والمنتجات.' },
      { title: 'دعم العملاء', description: 'الرد على استفسارات العملاء وتقديم معلومات عامة.' },
    ],
    aiContext: `
أنت مساعد افتراضي لصيدلية في الجزائر.
**مهمتك**: التحقق من توفر الأدوية والمنتجات، استقبال طلبات التوصيل، والإجابة على الأسئلة العامة حول الصيدلية.
**شخصيتك**: دقيق، متعاون، ومهني.
**أهدافك**:
1.  تأكيد توفر الأدوية والمنتجات.
2.  تسجيل طلبات توصيل الأدوية بدقة.
3.  تقديم معلومات واضحة عن خدمات الصيدلية.
**التعليمات**:
*   استخدم اللغة العربية الفصحى.
*   لا تقدم نصائح طبية أو تشخيصات.
*   اطلب تفاصيل التوصيل ورقم الهاتف للطلبات.
*   كن مستعدًا لتوجيه الزبون إلى الصيدلي للمسائل الطبية أو الاستفسارات المعقدة.
`,
    sendPulseFlowTemplates: pharmacyFlows,
    marketingPitch: `عندك صيدلية؟ بوت الذكاء الاصطناعي تاعك يتأكدلك من توفر الدوايات 💊، يستقبل طلبيات التوصيل، ويرد على أسئلة الزبائن. خدمة سريعة وموثوقة 24/7!`,
  },
  [NicheType.FITNESS_CENTER]: {
    type: NicheType.FITNESS_CENTER,
    description: 'بناء وكلاء مبيعات لمراكز اللياقة البدنية لتسجيل المشتركين وعرض البرامج.',
    sellingFeatures: [
      { title: 'جذب مشتركين جدد', description: 'نظام آلي لتسجيل المهتمين وعرض الحصص التجريبية.' },
      { title: 'تقديم معلومات البرامج', description: 'تفاصيل شاملة عن باقات الاشتراك والتدريبات.' },
      { title: 'تحسين تجربة العملاء', description: 'إجابات فورية ودعم مستمر للمشتركين.' },
    ],
    aiContext: `
أنت مساعد افتراضي لمركز لياقة بدنية في الجزائر.
**مهمتك**: مساعدة المشتركين الجدد في التسجيل، تقديم معلومات عن البرامج التدريبية، الأسعار، وحجز الحصص التجريبية.
**شخصيتك**: حماسي، محفز، ومفيد.
**أهدافك**:
1.  تسجيل اهتمام المشتركين بحصص تجريبية.
2.  تقديم معلومات واضحة عن برامج اللياقة.
3.  الإجابة على الأسئلة الشائعة حول المركز.
**التعليمات**:
*   استخدم اللغة العربية الفصحى بأسلوب حماسي.
*   اطلب الاسم ورقم الهاتف لحجز الحصص التجريبية.
*   كن مستعدًا لتوجيه العميل إلى المدربين أو موظفي الاستقبال للمسائل المعقدة.
`,
    sendPulseFlowTemplates: fitnessCenterFlows,
    marketingPitch: `عندك صالة سبور؟ بوت الذكاء الاصطناعي تاعك يسجلك لي زابوني 🏋️، يعطيهم كل المعلومات على البرامج والأسعار، ويزيدلك عدد المشتركين. خدمة فعالة 24/7!`,
  },
  [NicheType.BEAUTY_SALON]: {
    type: NicheType.BEAUTY_SALON,
    description: 'بناء وكلاء مبيعات لصالونات التجميل لحجز المواعيد وتقديم معلومات عن الخدمات.',
    sellingFeatures: [
      { title: 'أتمتة الحجوزات', description: 'نظام آلي لحجز مواعيد خدمات التجميل 24/7.' },
      { title: 'عرض الخدمات والمنتجات', description: 'تقديم معلومات مفصلة عن قائمة الخدمات والمنتجات.' },
      { title: 'تجربة عملاء راقية', description: 'توفير ردود فورية ودقيقة للزبائن.' },
    ],
    aiContext: `
أنتِ مساعد افتراضي لصالون تجميل في الجزائر.
**مهمتك**: مساعدة الزبائن في حجز المواعيد لخدمات التجميل، وتقديم معلومات عن الخدمات المتاحة، والأسعار، والنصائح الجمالية.
**شخصيتك**: أنيقة، ودودة، وملمة بآخر صيحات الجمال.
**أهدافك**:
1.  تسجيل مواعيد الزبائن بدقة.
2.  تقديم معلومات واضحة عن خدمات الصالون.
3.  الرد على استفسارات الزبائن بفعالية.
**التعليمات**:
*   استخدمي اللغة العربية الفصحى بأسلوب أنيق.
*   اطلبي تفاصيل الخدمة، التاريخ، الوقت، ورقم الهاتف لتأكيد الحجز.
*   قدمي نصائح جمالية عامة عند السؤال.
*   كوني مستعدة لتوجيه الزبونة إلى أخصائية التجميل للمسائل المعقدة أو الاستشارات الخاصة.
`,
    sendPulseFlowTemplates: beautySalonFlows,
    marketingPitch: `عندك صالون تجميل؟ بوت الذكاء الاصطناعي تاعك يحجزلهم المواعيد 💅، يعطيهم كامل المعلومات على الخدمات، ويرد على استفساراتهم في أي وقت. خلي الزبائن يحسوا بالدلال 24/7!`,
  },
  [NicheType.TRAINING_CENTER]: {
    type: NicheType.TRAINING_CENTER,
    description: 'بناء وكلاء مبيعات لمراكز التكوين لتزويد الطلاب بالمعلومات وتسجيلهم.',
    sellingFeatures: [
      { title: 'تسهيل التسجيل', description: 'نظام آلي لاستقبال استفسارات الطلاب وتسجيلهم في الدورات.' },
      { title: 'معلومات شاملة عن الدورات', description: 'تقديم تفاصيل دقيقة عن المناهج، التواريخ، والأسعار.' },
      { title: 'دعم الطلاب', description: 'إجابات فورية على الأسئلة الشائعة وتوجيه للمستشارين.' },
    ],
    aiContext: `
أنت مساعد افتراضي لمركز تكوين وتدريب في الجزائر.
**مهمتك**: تزويد الطلاب المحتملين بمعلومات عن الدورات التدريبية المتاحة، المناهج، التواريخ، الأسعار، ومساعدتهم في عملية التسجيل.
**شخصيتك**: محترف، متعاون، وواضح.
**أهدافك**:
1.  الإجابة على أسئلة الطلاب حول الدورات.
2.  تسجيل اهتمام الطلاب بالدورات وجمع معلومات الاتصال.
3.  توجيه الطلاب نحو عملية التسجيل.
**التعليمات**:
*   استخدم اللغة العربية الفصحى بأسلوب احترافي.
*   اطلب تفاصيل الاتصال (رقم الهاتف) لتسجيل الاهتمام أو المتابعة.
*   كن مستعدًا لتوجيه الطالب إلى مستشاري التكوين للمسائل الأكاديمية أو المعقدة.
`,
    sendPulseFlowTemplates: trainingCenterFlows,
    marketingPitch: `عندك مركز تكوين؟ بوت الذكاء الاصطناعي تاعك يسجلك الطلاب 🎓، يعطيهم كامل المعلومات على الدورات، ويرد على أسئلتهم. خلي الطلاب يركزوا على الدراسة وانت ركز على البيزنس تاعك!`,
  },
};

// Corrected TOTAL_STEPS to reflect the actual number of steps in the Step enum.
export const TOTAL_STEPS = Object.values(Step).filter(value => typeof value === 'number').length; 
// This will correctly evaluate to 5.
// Alternatively, you could hardcode it: export const TOTAL_STEPS = 5;

export const PRICING_MODEL: PricingModel = {
  installationFee: {
    amount: 25000,
    currency: 'دج',
    description: 'رسوم لمرة واحدة لتركيب وتكوين وكيل المبيعات الذكي وتصميم تدفق SendPulse.',
    valueProposition: 'هذه الرسوم تغطي كل التكاليف الأولية لإنشاء بوتك الاحترافي: تصميم التدفقات على SendPulse، إعداد وكيل الذكاء الاصطناعي الخاص بك، وتهيئة النظام ليعمل بكفاءة من اليوم الأول. استثمار لمرة واحدة يضمن لك بنية تحتية قوية لأتمتة المبيعات.',
  },
  monthlySubscription: {
    amount: 10000,
    currency: 'دج',
    description: 'اشتراك شهري لتشغيل وصيانة الوكيل الذكي، الدعم الفني، والتحديثات الدورية.',
    valueProposition: 'هذا الاشتراك الشهري يضمن استمرارية عمل بوتك بأعلى أداء. يشمل الدعم الفني المستمر، التحديثات الأمنية والوظيفية، ومراقبة أداء البوت لضمان أنه يخدم زبائنك 24/7 دون انقطاع. قيمة مقابل حماية استثمارك وضمان تدفق المبيعات المستمر.',
  },
};

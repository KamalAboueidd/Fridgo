import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: () => '',
  isRtl: false
});

const translations = {
  en: {
    // Navigation
    home: "Home",
    about: "About Us",
    features: "Features",
    signIn: "Sign In",
    detect: "DETECT",
    logout: "Logout",
    guestMode: "Running in Guest Mode. Sign in to save settings.",
    welcomeChef: "Welcome back, Chef {name}!",
    visionEngine: "VISION ENGINE V2.0",
    deciphering: "Deciphering ingredients, minimizing culinary waste. Powered by AI.",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",

    // Landing Hero
    aiVisionActive: "AI VISION V2.0 ACTIVE",
    heroTitlePart1: "Your Fridge,",
    heroTitlePart2: "Decoded by AI.",
    heroSubtitle: "Minimize grocery waste. Capture an image of your inventory, detect items with high-performance vision models, and render tailored recipes instantly.",
    getStarted: "Get Started",
    viewDemo: "View Demo",

    // Value Propositions
    instantScanTitle: "Instant Scan",
    instantScanDesc: "Scan multiple ingredients in seconds with high-confidence neural object matching.",
    smartRecipesTitle: "Smart Recipes",
    smartRecipesDesc: "Unlock optimized dish menus using only what you have, saving unnecessary grocery trips.",
    zeroWasteTitle: "Zero Food Waste",
    zeroWasteDesc: "Catalog expire windows. Receive cooking prompts for items nearing expiration.",

    // Live Viewport Demo
    realtimeVisionTitle: "Real-time Vision API",
    realtimeVisionDesc: "Watch how our computer vision and detection tags resolve visual items into inventory.",
    liveViewport: "Live Viewport",
    detectionTags: "Detection Tags",
    confidenceThreshold: "confidence threshold > 85%",
    decodedListDesc: "Decoded elements list. The confidence indexes determine if ingredients are accepted into inventory lists automatically.",
    simulatingCamera: "Simulating camera detection...",
    launchApp: "Launch App",
    gpuAcc: "GPU Acceleration: WebGL2",
    latency: "Latency: 48ms",

    // Workflow
    workflowTitle: "Intelligence Workflow",
    workflowDesc: "Discover how Fridgo orchestrates vision APIs and conversational LLMs.",
    step01: "Step 01: Scan your Fridge",
    step01Desc: "Snap a quick photo of your open fridge. Our computer vision model decodes the visual pixels, mapping items in milliseconds.",
    step02: "Step 02: Analyze & Catalog",
    step02Desc: "We categorize detected ingredients, count quantities, evaluate freshness windows, and flag items nearing expiration.",
    step03: "Step 03: Cook with AI Guidance",
    step03Desc: "Choose instant recipes dynamically tailored to your exact inventory. Adjust servings and directions on the fly via voice/chat.",
    clickPreview: "Click to preview state visualizer",
    phaseVisualizer: "Phase 0{step} Visualizer",

    // Testimonials
    chefEndorsements: "Chef Endorsements",
    chefEndorsementsDesc: "Hear what food industry leaders and home cooks say about Fridgo.",

    // FAQ
    faqTitle: "Frequently Asked Questions",
    faqDesc: "Clear answers to core questions about vision speed and privacy boundaries.",

    // Auth
    signinTitle: "Sign In",
    signinSubtitle: "Step into your AI-assisted kitchen.",
    emailAddress: "Email Address",
    passwordLabel: "Password",
    forgotPass: "Forgot?",
    placeholderEmail: "kamal@example.com",
    signinButton: "Sign In",
    noAccount: "Don't have an account?",
    createOne: "Create one now",
    createAccountTitle: "Create Account",
    createAccountSubtitle: "Unlock smart recipes and inventory tracking.",
    fullNameLabel: "Full Name",
    placeholderName: "Kamal Aboueidd",
    createAccountButton: "Create Account",
    alreadyAccount: "Already have an account?",
    forgotPasswordTitle: "Reset Password",
    forgotPasswordSubtitle: "Enter your email to receive recovery parameters.",
    sendRecovery: "Send Recovery Link",
    backSignin: "Back to Sign In",

    // Workspace / Dashboard
    workspaceTitle: "Culinary Workspace",
    clearAll: "Clear All",
    syncAccount: "Sync with Account",
    visionInput: "Vision Input",
    tapUpload: "Tap to upload fridge photo",
    tapReplace: "Tap to replace image",
    analyzingVisual: "Analyzing Visual Data...",
    scanFridgeImage: "Scan Fridge Image",
    scannedItems: "Scanned Items",
    inventoryWiped: "Inventory database wiped.",
    itemAdded: "{name} added to inventory.",
    itemRemoved: "{name} removed.",
    recipesGenerated: "AI generated {count} recipes!",
    recipeSaved: "Saved to cookbook!",
    recipeUnsaved: "Recipe unsaved.",
    activeGuide: "Active cooking guide: {title}",
    chatHistoryCleared: "Chat history cleared.",

    // Vision Box & Panels
    aiVisionBox: "AI Vision Box",
    visionBoxDesc: "Drag and drop your fridge scan image below to identify ingredients.",
    dragHere: "Click or drag image here",
    fileLimits: "PNG, JPG or WebP (max 5MB)",
    detectedInventory: "Detected Inventory",
    ingredientsCataloged: "{count} ingredients cataloged",
    addManualItem: "Add Item Manually",
    ingredientName: "Ingredient",
    ingredientCategory: "Category",
    ingredientQty: "Qty (e.g. 2 units, 200g)",
    addBtn: "Add",
    suggestedRecipes: "Suggested Recipes",
    recipesDesc: "Tailored matching suggestions based on active ingredients list.",
    findRecipes: "Find Recipes",
    matchedItemsCount: "{count} matched items",
    aiAssistant: "Fridgo AI Assistant",
    visionModel: "VISION INTEGRATED MODEL",
    cookingActive: "Cooking: {title}",
    askAdjustments: "Ask about adjustments (e.g. 'substitute milk')",

    // FAQ Details
    faqQ1: "How does Fridgo scan ingredients?",
    faqA1: "Fridgo uses a highly specialized computer vision model. When you upload a photo, it locates ingredient boundaries and calculates confidence matches against thousands of grocery classes.",
    faqQ2: "Does it work with packaged or canned food?",
    faqA2: "Yes! Our visual models detect both fresh produce and branded packages/cans, reading labels and shapes to verify ingredient names.",
    faqQ3: "What happens to the images I upload?",
    faqA3: "Fridgo is privacy-first. Visual scans are processed in-memory for immediate object extraction and are immediately discarded. No visual files are persisted on servers.",
    faqQ4: "Can I swap suggested ingredients in recipes?",
    faqA4: "Absolutely. Our conversational AI assistant is built for dynamic recipe modifications. Ask the chat box to swap milk, scale portions, or bypass steps, and it adapts instantly.",

    // Footer Details
    footerTagline: "Deciphering ingredients, minimizing culinary waste. Powered by advanced AI.",
    footerProducts: "Products",
    footerResources: "Resources",
    footerFeatures: "AI Vision Scanner",
    footerChat: "Interactive Assistant",
    footerRecipes: "Recipe Engine",
    footerPortions: "Dynamic Scaling",
    footerAPIDocs: "API Reference",
    footerSupport: "Support Center"
  },
  ar: {
    // Navigation
    home: "الرئيسية",
    about: "من نحن",
    features: "المميزات",
    signIn: "تسجيل الدخول",
    detect: "فحص الثلاجة",
    logout: "تسجيل الخروج",
    guestMode: "يعمل في وضع الزائر. سجل الدخول لحفظ إعداداتك.",
    welcomeChef: "مرحباً بك مجدداً، الشيف {name}!",
    visionEngine: "محرك الرؤية البصرية V2.0",
    deciphering: "فك رموز المقادير، تقليل الهدر الغذائي. مدعوم بالذكاء الاصطناعي.",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",

    // Landing Hero
    aiVisionActive: "رؤية الذكاء الاصطناعي V2.0 نشطة",
    heroTitlePart1: "ثلاجتك،",
    heroTitlePart2: "مفككة الرموز بالذكاء الاصطناعي.",
    heroSubtitle: "تخلص من هدر الطعام. التقط صورة لمحتويات ثلاجتك، واكتشف المكونات فورياً بموديلات رؤية حاسوبية ذكية، واحصل على وصفات طبخ مخصصة في ثوانٍ.",
    getStarted: "ابدأ الآن",
    viewDemo: "عرض تجريبي",

    // Value Propositions
    instantScanTitle: "فحص فوري",
    instantScanDesc: "افحص العديد من المكونات في ثوانٍ معدودة بمطابقة دقيقة تعتمد على الشبكات العصبية.",
    smartRecipesTitle: "وصفات ذكية",
    smartRecipesDesc: "احصل على وصفات طبخ مثالية باستخدام ما تملكه فقط ووفر عناء الذهاب للتسوق.",
    zeroWasteTitle: "بدون هدر طعام",
    zeroWasteDesc: "تتبع تواريخ الصلاحية واحصل على تنبيهات طبخ للمكونات القريبة من الانتهاء.",

    // Live Viewport Demo
    realtimeVisionTitle: "رؤية فورية عبر الـ API",
    realtimeVisionDesc: "شاهد كيف تقوم الرؤية الحاسوبية بتحليل المكونات وتحويلها إلى قائمة مخزون تفاعلية.",
    liveViewport: "شاشة الكاميرا الحية",
    detectionTags: "علامات الاكتشاف",
    confidenceThreshold: "معدل الثقة > 85%",
    decodedListDesc: "قائمة العناصر المكتشفة. تحدد معدلات الثقة ما إذا كان المكون مقبولاً تلقائياً في قائمة المخزون.",
    simulatingCamera: "محاكاة الفحص بالكاميرا الحية...",
    launchApp: "فتح التطبيق",
    gpuAcc: "تسريع الكرت: WebGL2",
    latency: "زمن الاستجابة: 48 ملي ثانية",

    // Workflow
    workflowTitle: "دورة عمل النظام الذكي",
    workflowDesc: "اكتشف كيف يربط فريدجو بين واجهات تحليل الصور وموديلات المحادثة الذكية.",
    step01: "الخطوة 01: فحص الثلاجة",
    step01Desc: "التقط صورة سريعة لثلاجتك المفتوحة. يقوم موديل الرؤية الحاسوبية بفك رموز البكسلات ورسم المقادير في أجزاء من الثانية.",
    step02: "الخطوة 02: التحليل والتصنيف",
    step02Desc: "نصنف المكونات المكتشفة، ونحدد الكميات ونطاقات الطازجية، وننبهك بالمواد القريبة من التلف.",
    step03: "الخطوة 03: الطبخ بتوجيه ذكي",
    step03Desc: "اختر وصفات فوريّة مصممة خصيصاً لمكوناتك. عدل الحصص والاتجاهات أثناء الطبخ من خلال المحادثة الذكية.",
    clickPreview: "انقر لمعاينة حالة المحاكي",
    phaseVisualizer: "محاكي المرحلة 0{step}",

    // Testimonials
    chefEndorsements: "توصيات الطهاة والمستخدمين",
    chefEndorsementsDesc: "ماذا يقول قادة قطاع الطهي وعشاق الطبخ المنزلي عن منصة فريدجو.",

    // FAQ
    faqTitle: "الأسئلة الشائعة",
    faqDesc: "إجابات واضحة عن الأسئلة الشائعة حول سرعة الفحص وحدود الخصوصية.",

    // Auth
    signinTitle: "تسجيل الدخول",
    signinSubtitle: "خطوة واحدة نحو مطبخك المدعوم بالذكاء الاصطناعي.",
    emailAddress: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور",
    forgotPass: "نسيت؟",
    placeholderEmail: "kamal@example.com",
    signinButton: "تسجيل الدخول",
    noAccount: "ليس لديك حساب؟",
    createOne: "أنشئ حساباً الآن",
    createAccountTitle: "إنشاء حساب",
    createAccountSubtitle: "افتح مزايا الوصفات الذكية وتتبع المخزون الغذائي.",
    fullNameLabel: "الاسم الكامل",
    placeholderName: "كمال",
    createAccountButton: "إنشاء حساب",
    alreadyAccount: "لديك حساب بالفعل؟",
    forgotPasswordTitle: "استعادة كلمة المرور",
    forgotPasswordSubtitle: "أدخل بريدك الإلكتروني لاستلام تعليمات الاسترداد.",
    sendRecovery: "إرسال رابط الاستعادة",
    backSignin: "العودة لتسجيل الدخول",

    // Workspace / Dashboard
    workspaceTitle: "مساحة عمل الطهي",
    clearAll: "مسح الكل",
    syncAccount: "ربط مع الحساب",
    visionInput: "مدخل الرؤية البصرية",
    tapUpload: "انقر لرفع صورة الثلاجة",
    tapReplace: "انقر لاستبدال الصورة",
    analyzingVisual: "جاري تحليل البيانات البصرية...",
    scanFridgeImage: "فحص صورة الثلاجة",
    scannedItems: "المواد المكتشفة",
    inventoryWiped: "تم مسح قاعدة بيانات المخزون.",
    itemAdded: "تمت إضافة {name} إلى المخزون.",
    itemRemoved: "تمت إزالة {name}.",
    recipesGenerated: "تم توليد {count} وصفات بالذكاء الاصطناعي!",
    recipeSaved: "تم حفظ الوصفة في كتاب الطبخ الخاص بك!",
    recipeUnsaved: "تم إلغاء حفظ الوصفة.",
    activeGuide: "دليل الطبخ النشط: {title}",
    chatHistoryCleared: "تم مسح سجل المحادثة.",

    // Vision Box & Panels
    aiVisionBox: "صندوق الرؤية الحاسوبية",
    visionBoxDesc: "اسحب وأسقط صورة المسح لثلاجتك أدناه للتعرف على المكونات.",
    dragHere: "انقر أو اسحب الصورة هنا",
    fileLimits: "PNG, JPG أو WebP (بحد أقصى 5 ميجابايت)",
    detectedInventory: "المخزون المكتشف",
    ingredientsCataloged: "تم تصنيف {count} مكونات",
    addManualItem: "إضافة عنصر يدوياً",
    ingredientName: "المكون",
    ingredientCategory: "التصنيف",
    ingredientQty: "الكمية (مثال: قطعتين، 200 جرام)",
    addBtn: "إضافة",
    suggestedRecipes: "الوصفات المقترحة",
    recipesDesc: "اقتراحات طبخ مخصصة بناءً على قائمة مكوناتك النشطة.",
    findRecipes: "ابحث عن وصفات",
    matchedItemsCount: "{count} مكونات متطابقة",
    aiAssistant: "مساعد فريدجو الذكي",
    visionModel: "نموذج متكامل للرؤية البصرية",
    cookingActive: "جاري طهي: {title}",
    askAdjustments: "اسأل عن أي تعديلات (مثال: 'استبدل الحليب')",

    // FAQ Details
    faqQ1: "كيف يقوم فريدجو بفحص المكونات؟",
    faqA1: "يستخدم فريدجو نموذج رؤية حاسوبية متخصص. عند رفع صورة، يحدد حدود المكونات ويحسب تطابق الثقة مع آلاف الفئات الغذائية.",
    faqQ2: "هل يعمل التطبيق مع الأطعمة المعلبة أو المعبأة؟",
    faqA2: "نعم! تكتشف نماذجنا البصرية كل من المنتجات الطازجة والعبوات/العلب ذات العلامات التجارية، وتقرأ الملصقات والأشكال للتحقق من أسماء المكونات.",
    faqQ3: "ماذا يحدث للصور التي أقوم برفعها؟",
    faqA3: "خصوصيتك هي أولويتنا. تتم معالجة الصور المرفوعة في الذاكرة المؤقتة لاستخراج المكونات فوراً وتُحذف مباشرة بعدها، ولا يتم حفظ أي ملفات صور على خوادمنا.",
    faqQ4: "هل يمكنني استبدال المكونات المقترحة في الوصفات؟",
    faqA4: "بالتأكيد. تم بناء مساعدنا الذكي ليتيح لك تعديل الوصفات ديناميكياً. اسأله استبدال الحليب، أو تغيير حجم الحصص، أو تجاوز خطوات معينة، وسيتكيف فوراً.",

    // Footer Details
    footerTagline: "فك رموز المقادير، وتقليل الهدر الغذائي. مدعوم بالذكاء الاصطناعي المتقدم.",
    footerProducts: "المنتجات",
    footerResources: "الموارد",
    footerFeatures: "ماسح الرؤية الذكي",
    footerChat: "المساعد التفاعلي",
    footerRecipes: "محرك الوصفات",
    footerPortions: "تعديل الحصص الديناميكي",
    footerAPIDocs: "توثيق الـ API",
    footerSupport: "مركز الدعم"
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('fridgo_language') || 'en';
  });

  const isRtl = language === 'ar';

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('lang', language);
    if (isRtl) {
      root.setAttribute('dir', 'rtl');
      root.classList.add('rtl');
    } else {
      root.setAttribute('dir', 'ltr');
      root.classList.remove('rtl');
    }
    localStorage.setItem('fridgo_language', language);
  }, [language, isRtl]);

  const t = (key, params = {}) => {
    let text = translations[language]?.[key] || translations['en']?.[key] || key;
    Object.keys(params).forEach(p => {
      text = text.replace(`{${p}}`, params[p]);
    });
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

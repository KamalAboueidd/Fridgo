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
    guestMode: "Scan your fridge, manage ingredients, and cook smarter.",
    continueAsGuest: "Continue as Guest",
    portfolioDemoNotice: "Portfolio Preview: The backend server is currently offline. Use Guest Mode to explore the full interactive workspace immediately.",
    welcomeChef: "Welcome back, Chef {name}!",
    visionEngine: "VISION ENGINE V2.0",
    deciphering: "Deciphering ingredients, minimizing culinary waste. Powered by AI.",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",

    // Landing Hero
    heroTitlePart1: "Your Fridge,",
    heroTitlePart2: "Organized for Every Meal.",
    heroSubtitle: "Minimize grocery waste. Upload a photo of your fridge, catalog ingredients with visual photos, get matched recipes, and check calories or barcodes in seconds.",
    getStarted: "Open Workspace",
    viewDemo: "Explore Calories",

    // Value Propositions
    instantScanTitle: "Instant Fridge Scan",
    instantScanDesc: "Upload a photo of your fridge to catalog ingredients, quantities, and photos in seconds.",
    smartRecipesTitle: "Matched Recipes & Guide",
    smartRecipesDesc: "Get dishes built around what you already have, with a cooking assistant for swaps and steps.",
    zeroWasteTitle: "Meal Picks & Calories",
    zeroWasteDesc: "Get meal recommendations by time and mood, look up food macros, or scan product barcodes.",

    // Live Viewport Demo
    realtimeVisionTitle: "Ingredient Detection Preview",
    realtimeVisionDesc: "See how Fridgo identifies ingredients from your fridge photo and organizes them into your kitchen inventory.",
    liveViewport: "Fridge Scan",
    detectionTags: "Detected Ingredients",
    confidenceThreshold: "High accuracy matching",
    decodedListDesc: "Each recognized ingredient is automatically categorized with its estimated match score and added to your inventory.",
    simulatingCamera: "Ready to scan your fridge",
    launchApp: "Open Workspace",
    gpuAcc: "Instant preview",
    latency: "No sign-up required",

    // Workflow
    workflowTitle: "How Fridgo Works",
    workflowDesc: "Three simple steps to turn what is already in your fridge into a great meal.",
    step01: "Step 1: Upload a Fridge Photo",
    step01Desc: "Take or upload a quick photo of your open fridge so Fridgo can identify the ingredients you have on hand.",
    step02: "Step 2: Review Your Inventory",
    step02Desc: "Automatically organize detected items by category and quantity, or add and edit ingredients manually anytime.",
    step03: "Step 3: Cook with Step-by-Step Help",
    step03Desc: "Pick a recipe matched to your ingredients and use the cooking assistant to swap items or adjust portions on the fly.",
    clickPreview: "Click to view details",
    phaseVisualizer: "Step {step} Overview",

    // Testimonials
    chefEndorsements: "Chef Endorsements",
    chefEndorsementsDesc: "Hear what food industry leaders and home cooks say about Fridgo.",

    // FAQ
    faqTitle: "Frequently Asked Questions",
    faqDesc: "Clear answers about fridge scanning, nutrition lookup, and how Fridgo works.",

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
    aiVisionBox: "Fridge Scanner",
    visionBoxDesc: "Drag and drop a photo of your fridge below to identify ingredients.",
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
    recipesDesc: "Tailored matching suggestions based on your active ingredients list.",
    findRecipes: "Find Recipes",
    matchedItemsCount: "{count} matched items",
    aiAssistant: "Cooking Assistant",
    visionModel: "Recipe guide & substitutions",
    cookingActive: "Cooking: {title}",
    askAdjustments: "Ask about adjustments (e.g. 'substitute milk')",

    // FAQ Details
    faqQ1: "How does Fridgo scan ingredients?",
    faqA1: "Upload a photo of your fridge or groceries in the workspace. Fridgo identifies visible food items, organizes them by category and quantity, and pairs each item with an ingredient photo.",
    faqQ2: "Can I check calories and packaged product barcodes?",
    faqA2: "Yes. Open the Nutrition page to search any food name or enter an 8 to 14 digit product barcode to inspect calories per 100g, protein, carbs, fat, and Nutri-Score, and add items to a live meal calculator.",
    faqQ3: "What happens to the images I upload?",
    faqA3: "Fridgo is privacy-first. Images are resized in your browser and processed in-memory only to extract ingredients, without requiring an account or storing your photos.",
    faqQ4: "Can I get meal ideas based on my time and mood?",
    faqA4: "Yes. In Meal Picks, choose whether it is breakfast, lunch, dinner, or a snack, whether you are cooking at home or eating out, and your mood or activity—Fridgo recommends tailored meals with calories, macros, and steps.",

    // Footer Details
    footerTagline: "Turn what is in your fridge into practical meals, track calories, and reduce daily food waste.",
    footerProducts: "Products",
    footerResources: "Resources",
    footerFeatures: "Fridge Scanner",
    footerChat: "Cooking Assistant",
    footerRecipes: "Matched Recipes",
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
    guestMode: "افحص ثلاجتك، نظّم مكوناتك، واطبخ بذكاء.",
    continueAsGuest: "المتابعة كزائر",
    portfolioDemoNotice: "معاينة بورتفوليو: الخادم الخلفي غير متصل حالياً. يمكنك استخدام وضع الزائر لتجربة التطبيق بالكامل فوراً.",
    welcomeChef: "مرحباً بك مجدداً، الشيف {name}!",
    visionEngine: "محرك الرؤية البصرية V2.0",
    deciphering: "فك رموز المقادير، تقليل الهدر الغذائي. مدعوم بالذكاء الاصطناعي.",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",

    // Landing Hero
    heroTitlePart1: "ثلاجتك،",
    heroTitlePart2: "مرتبة لكل وجبة.",
    heroSubtitle: "قلل هدر الطعام. ارفع صورة لثلاجتك، نظّم مكوناتك، احصل على وصفات تناسب الموجود عندك، واحسب السعرات أو ابحث بالباركود في ثوانٍ.",
    getStarted: "افتح مساحة العمل",
    viewDemo: "حاسبة السعرات",

    // Value Propositions
    instantScanTitle: "فحص فوري للثلاجة",
    instantScanDesc: "ارفع صورة لثلاجتك لاستخراج المكونات والكميات وتصنيفها بصور واضحة في ثوانٍ.",
    smartRecipesTitle: "وصفات ومساعد طبخ",
    smartRecipesDesc: "احصل على وصفات من الموجود عندك فعلاً مع مساعد لتبديل المكونات وتعديل الحصص.",
    zeroWasteTitle: "ترشيحات وسعرات حرارية",
    zeroWasteDesc: "ترشيحات وجبات حسب وقتك ومزاجك، مع حاسبة سعرات وبحث مباشر بالباركود.",

    // Live Viewport Demo
    realtimeVisionTitle: "معاينة اكتشاف المكونات",
    realtimeVisionDesc: "شاهد كيف يتعرف فريدجو على مكونات ثلاجتك ويرتبها في قائمة مخزون واضحة.",
    liveViewport: "مسح الثلاجة",
    detectionTags: "المكونات المكتشفة",
    confidenceThreshold: "مطابقة عالية الدقة",
    decodedListDesc: "يتم تصنيف كل مكون مكتشف تلقائياً وإضافته إلى قائمة مخزونك لتسهيل اختيار الوصفات.",
    simulatingCamera: "جاهز لفحص ثلاجتك",
    launchApp: "افتح مساحة العمل",
    gpuAcc: "معاينة فورية",
    latency: "بدون تسجيل دخول",

    // Workflow
    workflowTitle: "كيف يعمل فريدجو",
    workflowDesc: "ثلاث خطوات بسيطة لتحويل المكونات الموجودة في ثلاجتك إلى وجبة لذيذة.",
    step01: "الخطوة 1: ارفع صورة للثلاجة",
    step01Desc: "التقط أو ارفع صورة سريعة لثلاجتك ليتعرف فريدجو على المكونات المتوفرة لديك.",
    step02: "الخطوة 2: راجع قائمة المخزون",
    step02Desc: "رتّب المكونات المكتشفة حسب التصنيف والكمية، أو أضف وعدّل أي عنصر يدوياً بسهولة.",
    step03: "الخطوة 3: اطبخ بخطوات واضحة",
    step03Desc: "اختر وصفة تناسب مكوناتك واستعن بالمساعد لتبديل أي مكون أو تعديل الكميات أثناء الطبخ.",
    clickPreview: "انقر لعرض التفاصيل",
    phaseVisualizer: "ملخص الخطوة {step}",

    // Testimonials
    chefEndorsements: "توصيات الطهاة والمستخدمين",
    chefEndorsementsDesc: "ماذا يقول قادة قطاع الطهي وعشاق الطبخ المنزلي عن منصة فريدجو.",

    // FAQ
    faqTitle: "الأسئلة الشائعة",
    faqDesc: "إجابات واضحة حول فحص الثلاجة، حاسبة السعرات، وطريقة عمل فريدجو.",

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
    aiVisionBox: "ماسح الثلاجة",
    visionBoxDesc: "اسحب وأسقط صورة ثلاجتك أدناه للتعرف على المكونات.",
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
    aiAssistant: "مساعد الطهي",
    visionModel: "دليل الوصفات وبدائل المكونات",
    cookingActive: "جاري طهي: {title}",
    askAdjustments: "اسأل عن أي تعديلات (مثال: 'استبدل الحليب')",

    // FAQ Details
    faqQ1: "كيف يقوم فريدجو بفحص المكونات؟",
    faqA1: "ارفع صورة لثلاجتك أو مكوناتك في مساحة العمل، وسيقوم فريدجو باستخراج المكونات الظاهرة وتنظيمها حسب التصنيف والكمية مع صورة لكل مكون.",
    faqQ2: "هل يمكنني معرفة السعرات والبحث بالباركود؟",
    faqA2: "نعم. من صفحة السعرات يمكنك البحث باسم أي طعام أو إدخال رقم باركود (8 إلى 14 رقم) لمعرفة السعرات والبروتين والكربوهيدرات والدهون وتجميع سعرات وجبتك بالكامل.",
    faqQ3: "ماذا يحدث للصور التي أقوم برفعها؟",
    faqA3: "خصوصيتك أولوية. يتم ضغط الصور في متصفحك ومعالجتها في الذاكرة فقط لاستخراج المكونات دون الحاجة لتسجيل دخول أو حفظ الصور.",
    faqQ4: "هل يمكنني الحصول على ترشيحات وجبات حسب وقتي ومزاجي؟",
    faqA4: "بالتأكيد. في قسم ترشيحات لك، اختر وقت الوجبة (فطار، غداء، عشاء)، وهل ستطبخ في البيت أم ستأكل بالخارج، واكتب حالتك أو نشاطك لتحصل على ترشيحات دقيقة بالسعرات والخطوات.",

    // Footer Details
    footerTagline: "حوّل ما في ثلاجتك إلى وجبات عملية، وتابع سعراتك، وقلل هدر الطعام يومياً.",
    footerProducts: "المنتجات",
    footerResources: "الموارد",
    footerFeatures: "ماسح الثلاجة",
    footerChat: "مساعد الطبخ",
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

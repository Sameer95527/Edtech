// Multi-language translations for Smart India RealWorldEd
// Currently supports: English, Hindi, Tamil, Telugu, Bengali, Marathi
// 
// HOW TO ADD MORE LANGUAGES:
// 1. Add the language to SUPPORTED_LANGUAGES in indiaConfig.js with code, name, native, and flag
// 2. Add a new language object below (copy the structure from existing ones)
// 3. Add the language to getLanguageName() function at the bottom
// 4. Test by selecting the language in the UI dropdown
//
// SUPPORTED LANGUAGE CODES:
// en - English, hi - Hindi, ta - Tamil, te - Telugu, bn - Bengali, mr - Marathi
// TO ADD: gu - Gujarati, kn - Kannada, ml - Malayalam, pa - Punjabi

export const TRANSLATIONS = {
  en: {
    // Navigation & Tabs
    overview: 'Overview',
    skills: 'Skills to Learn',
    roadmap: 'Learning Roadmap',
    jobRoles: 'Job Roles',
    projects: 'Project Ideas',
    resources: 'Resources',
    career: 'Career Path',
    
    // Headers
    learningJourney: 'Your Learning Journey',
    careerGuidance: 'AI-Powered Career Guidance',
    
    // Buttons
    askMentor: 'Ask AI Mentor',
    sendMessage: 'Send Message',
    backToDashboard: 'Back to Dashboard',
    viewSchemes: 'Government Schemes',
    searchJobs: 'Search Jobs',
    learningPlatforms: 'Learning Platforms',
    
    // Labels
    yourLevel: 'Your Level',
    learningMode: 'Learning Mode',
    language: 'Language',
    chatWithMentor: 'Chat with AI Mentor',
    
    // Career Overview
    careerOverview: 'Career Path Overview',
    skillsToLearn: 'Skills You Need to Learn',
    projectIdeas: 'Hands-on Project Ideas',
    
    // Schemes
    schemesTitle: '🏛️ Government Schemes for You',
    schemesSubtitle: 'Click to see scholarships, skill training & funding opportunities',
    eligibility: 'Eligibility',
    benefits: 'Benefits',
    applyNow: 'Apply Now',
    
    // Jobs
    jobsTitle: '💼 Search Jobs on Top Portals',
    jobsSubtitle: 'Pre-filled searches for your skill level',
    expectedSalary: 'Expected Salary',
    topLocations: 'Top Locations',
    searchOn: 'Search on',
    
    // Learning
    learningTitle: '📚 Learning Platforms',
    learningSubtitle: 'Free & affordable courses from top institutions',
    freeCourses: 'FREE Government Platforms',
    affordablePlatforms: 'Affordable Learning Platforms',
    exploreCourses: 'Explore Courses',
    
    // Projects
    projectsTitle: 'Build These Projects',
    projectTip: 'Pro Tip',
    projectTipText: 'Push each project to GitHub and add it to your portfolio!',
    
    // Chat
    typeMessage: 'Type your question...',
    chatPlaceholder: 'Ask me anything about your learning journey...',
    
    // Messages
    languageChanged: 'Language changed to',
    loading: 'Loading...',
    loadingContent: 'Loading content in',
  },

  hi: {
    // हिन्दी (Hindi)
    // Navigation & Tabs
    overview: 'सारांश',
    skills: 'सीखने के कौशल',
    roadmap: 'सीखने का रोडमैप',
    jobRoles: 'नौकरी की भूमिकाएं',
    projects: 'प्रोजेक्ट आइडिया',
    resources: 'संसाधन',
    career: 'करियर पथ',
    
    // Headers
    learningJourney: 'आपकी सीखने की यात्रा',
    careerGuidance: 'AI-संचालित करियर मार्गदर्शन',
    
    // Buttons
    askMentor: 'AI गुरु से पूछें',
    sendMessage: 'संदेश भेजें',
    backToDashboard: 'डैशबोर्ड पर वापस',
    viewSchemes: 'सरकारी योजनाएं',
    searchJobs: 'नौकरी खोजें',
    learningPlatforms: 'शिक्षण मंच',
    
    // Labels
    yourLevel: 'आपका स्तर',
    learningMode: 'सीखने का तरीका',
    language: 'भाषा',
    chatWithMentor: 'AI गुरु से बात करें',
    
    // Career Overview
    careerOverview: 'करियर पथ सारांश',
    skillsToLearn: 'आपको ये कौशल सीखने होंगे',
    projectIdeas: 'व्यावहारिक प्रोजेक्ट आइडिया',
    
    // Schemes
    schemesTitle: '🏛️ आपके लिए सरकारी योजनाएं',
    schemesSubtitle: 'छात्रवृत्ति, कौशल प्रशिक्षण और फंडिंग देखने के लिए क्लिक करें',
    eligibility: 'पात्रता',
    benefits: 'लाभ',
    applyNow: 'अभी आवेदन करें',
    
    // Jobs
    jobsTitle: '💼 शीर्ष पोर्टलों पर नौकरी खोजें',
    jobsSubtitle: 'आपके कौशल स्तर के लिए पहले से भरी खोजें',
    expectedSalary: 'अपेक्षित वेतन',
    topLocations: 'प्रमुख स्थान',
    searchOn: 'पर खोजें',
    
    // Learning
    learningTitle: '📚 शिक्षण मंच',
    learningSubtitle: 'शीर्ष संस्थानों से मुफ्त और किफायती पाठ्यक्रम',
    freeCourses: 'मुफ्त सरकारी मंच',
    affordablePlatforms: 'किफायती शिक्षण मंच',
    exploreCourses: 'पाठ्यक्रम देखें',
    
    // Projects
    projectsTitle: 'ये प्रोजेक्ट बनाएं',
    projectTip: 'महत्वपूर्ण सुझाव',
    projectTipText: 'प्रत्येक प्रोजेक्ट को GitHub पर डालें और अपने पोर्टफोलियो में जोड़ें!',
    
    // Chat
    typeMessage: 'अपना सवाल लिखें...',
    chatPlaceholder: 'अपनी सीखने की यात्रा के बारे में कुछ भी पूछें...',
    
    // Messages
    languageChanged: 'भाषा बदल गई',
    loading: 'लोड हो रहा है...',
    loadingContent: 'सामग्री लोड हो रही है',
  },

  ta: {
    // தமிழ் (Tamil)
    // Navigation & Tabs
    overview: 'கண்ணோட்டம்',
    skills: 'கற்க வேண்டிய திறன்கள்',
    roadmap: 'கற்றல் பாதை வரைபடம்',
    jobRoles: 'வேலை பங்குகள்',
    projects: 'திட்ட யோசனைகள்',
    resources: 'வளங்கள்',
    career: 'தொழில் பாதை',
    
    // Headers
    learningJourney: 'உங்கள் கற்றல் பயணம்',
    careerGuidance: 'AI-இயங்கும் தொழில் வழிகாட்டுதல்',
    
    // Buttons
    askMentor: 'AI வழிகாட்டியை கேளுங்கள்',
    sendMessage: 'செய்தி அனுப்பு',
    backToDashboard: 'டாஷ்போர்டுக்கு திரும்பு',
    viewSchemes: 'அரசு திட்டங்கள்',
    searchJobs: 'வேலை தேடு',
    learningPlatforms: 'கற்றல் தளங்கள்',
    
    // Labels
    yourLevel: 'உங்கள் நிலை',
    learningMode: 'கற்றல் முறை',
    language: 'மொழி',
    chatWithMentor: 'AI வழிகாட்டியுடன் பேசு',
    
    // Career Overview
    careerOverview: 'தொழில் பாதை கண்ணோட்டம்',
    skillsToLearn: 'நீங்கள் கற்க வேண்டிய திறன்கள்',
    projectIdeas: 'நடைமுறை திட்ட யோசனைகள்',
    
    // Schemes
    schemesTitle: '🏛️ உங்களுக்கான அரசு திட்டங்கள்',
    schemesSubtitle: 'உதவித்தொகை, திறன் பயிற்சி மற்றும் நிதியுதவி காண கிளிக் செய்க',
    eligibility: 'தகுதி',
    benefits: 'நன்மைகள்',
    applyNow: 'இப்போது விண்ணப்பிக்கவும்',
    
    // Jobs
    jobsTitle: '💼 சிறந்த தளங்களில் வேலை தேடு',
    jobsSubtitle: 'உங்கள் திறன் நிலைக்கு முன்பே நிரப்பப்பட்ட தேடல்கள்',
    expectedSalary: 'எதிர்பார்க்கப்படும் சம்பளம்',
    topLocations: 'முக்கிய இடங்கள்',
    searchOn: 'இதில் தேடு',
    
    // Learning
    learningTitle: '📚 கற்றல் தளங்கள்',
    learningSubtitle: 'சிறந்த நிறுவனங்களிலிருந்து இலவச மற்றும் மலிவு படிப்புகள்',
    freeCourses: 'இலவச அரசு தளங்கள்',
    affordablePlatforms: 'மலிவு கற்றல் தளங்கள்',
    exploreCourses: 'படிப்புகளை ஆராயுங்கள்',
    
    // Projects
    projectsTitle: 'இந்த திட்டங்களை உருவாக்குங்கள்',
    projectTip: 'முக்கிய குறிப்பு',
    projectTipText: 'ஒவ்வொரு திட்டத்தையும் GitHub-இல் சேர்த்து உங்கள் போர்ட்ஃபோலியோவில் சேர்க்கவும்!',
    
    // Chat
    typeMessage: 'உங்கள் கேள்வியை தட்டச்சு செய்க...',
    chatPlaceholder: 'உங்கள் கற்றல் பயணம் பற்றி எதையும் கேளுங்கள்...',
    
    // Messages
    languageChanged: 'மொழி மாற்றப்பட்டது',
    loading: 'ஏற்றுகிறது...',
    loadingContent: 'உள்ளடக்கம் ஏற்றப்படுகிறது',
  },

  te: {
    // తెలుగు (Telugu)
    // Navigation & Tabs
    overview: 'సమీక్ష',
    skills: 'నేర్చుకోవలసిన నైపుణ్యాలు',
    roadmap: 'అభ్యాస రోడ్‌మ్యాప్',
    jobRoles: 'ఉద్యోగ పాత్రలు',
    projects: 'ప్రాజెక్ట్ ఆలోచనలు',
    resources: 'వనరులు',
    career: 'కెరీర్ మార్గం',
    
    // Headers
    learningJourney: 'మీ అభ్యాస ప్రయాణం',
    careerGuidance: 'AI-ఆధారిత కెరీర్ మార్గదర్శకత్వం',
    
    // Buttons
    askMentor: 'AI మార్గదర్శిని అడగండి',
    sendMessage: 'సందేశం పంపండి',
    backToDashboard: 'డాష్‌బోర్డ్‌కు తిరిగి',
    viewSchemes: 'ప్రభుత్వ పథకాలు',
    searchJobs: 'ఉద్యోగాలు వెతకండి',
    learningPlatforms: 'అభ్యాస వేదికలు',
    
    // Labels
    yourLevel: 'మీ స్థాయి',
    learningMode: 'అభ్యాస పద్ధతి',
    language: 'భాష',
    chatWithMentor: 'AI మార్గదర్శితో చాట్ చేయండి',
    
    // Career Overview
    careerOverview: 'కెరీర్ మార్గం సమీక్ష',
    skillsToLearn: 'మీరు నేర్చుకోవలసిన నైపుణ్యాలు',
    projectIdeas: 'ప్రాక్టికల్ ప్రాజెక్ట్ ఆలోచనలు',
    
    // Schemes
    schemesTitle: '🏛️ మీ కోసం ప్రభుత్వ పథకాలు',
    schemesSubtitle: 'స్కాలర్‌షిప్‌లు, నైపుణ్య శిక్షణ మరియు నిధులను చూడటానికి క్లిక్ చేయండి',
    eligibility: 'అర్హత',
    benefits: 'ప్రయోజనాలు',
    applyNow: 'ఇప్పుడే దరఖాస్తు చేయండి',
    
    // Jobs
    jobsTitle: '💼 టాప్ పోర్టల్స్‌లో ఉద్యోగాలు వెతకండి',
    jobsSubtitle: 'మీ నైపుణ్య స్థాయి కోసం ముందుగా నింపిన శోధనలు',
    expectedSalary: 'అంచనా జీతం',
    topLocations: 'ప్రధాన స్థానాలు',
    searchOn: 'లో వెతకండి',
    
    // Learning
    learningTitle: '📚 అభ్యాస వేదికలు',
    learningSubtitle: 'ప్రముఖ సంస్థల నుండి ఉచిత మరియు సరసమైన కోర్సులు',
    freeCourses: 'ఉచిత ప్రభుత్వ వేదికలు',
    affordablePlatforms: 'సరసమైన అభ్యాస వేదికలు',
    exploreCourses: 'కోర్సులను అన్వేషించండి',
    
    // Projects
    projectsTitle: 'ఈ ప్రాజెక్ట్‌లను రూపొందించండి',
    projectTip: 'ముఖ్యమైన చిట్కా',
    projectTipText: 'ప్రతి ప్రాజెక్ట్‌ను GitHub కు పుష్ చేసి మీ పోర్ట్‌ఫోలియోకు జోడించండి!',
    
    // Chat
    typeMessage: 'మీ ప్రశ్న టైప్ చేయండి...',
    chatPlaceholder: 'మీ అభ్యాస ప్రయాణం గురించి ఏదైనా అడగండి...',
    
    // Messages
    languageChanged: 'భాష మార్చబడింది',
    loading: 'లోడ్ అవుతోంది...',
    loadingContent: 'కంటెంట్ లోడ్ అవుతోంది',
  },

  bn: {
    // বাংলা (Bengali)
    // Navigation & Tabs
    overview: 'সারসংক্ষেপ',
    skills: 'শেখার দক্ষতা',
    roadmap: 'শেখার রোডম্যাপ',
    jobRoles: 'চাকরির ভূমিকা',
    projects: 'প্রকল্প ধারণা',
    resources: 'সংস্থান',
    career: 'ক্যারিয়ার পথ',
    
    // Headers
    learningJourney: 'আপনার শেখার যাত্রা',
    careerGuidance: 'AI-চালিত ক্যারিয়ার নির্দেশনা',
    
    // Buttons
    askMentor: 'AI পরামর্শদাতাকে জিজ্ঞাসা করুন',
    sendMessage: 'বার্তা পাঠান',
    backToDashboard: 'ড্যাশবোর্ডে ফিরে যান',
    viewSchemes: 'সরকারি প্রকল্প',
    searchJobs: 'চাকরি খুঁজুন',
    learningPlatforms: 'শেখার প্ল্যাটফর্ম',
    
    // Labels
    yourLevel: 'আপনার স্তর',
    learningMode: 'শেখার পদ্ধতি',
    language: 'ভাষা',
    chatWithMentor: 'AI পরামর্শদাতার সাথে চ্যাট করুন',
    
    // Career Overview
    careerOverview: 'ক্যারিয়ার পথ সারসংক্ষেপ',
    skillsToLearn: 'আপনার যে দক্ষতা শিখতে হবে',
    projectIdeas: 'ব্যবহারিক প্রকল্প ধারণা',
    
    // Schemes
    schemesTitle: '🏛️ আপনার জন্য সরকারি প্রকল্প',
    schemesSubtitle: 'বৃত্তি, দক্ষতা প্রশিক্ষণ এবং তহবিল দেখতে ক্লিক করুন',
    eligibility: 'যোগ্যতা',
    benefits: 'সুবিধা',
    applyNow: 'এখনই আবেদন করুন',
    
    // Jobs
    jobsTitle: '💼 শীর্ষ পোর্টালে চাকরি খুঁজুন',
    jobsSubtitle: 'আপনার দক্ষতার স্তরের জন্য পূর্ব-পূরণ করা অনুসন্ধান',
    expectedSalary: 'প্রত্যাশিত বেতন',
    topLocations: 'প্রধান অবস্থান',
    searchOn: 'এ খুঁজুন',
    
    // Learning
    learningTitle: '📚 শেখার প্ল্যাটফর্ম',
    learningSubtitle: 'শীর্ষ প্রতিষ্ঠান থেকে বিনামূল্যে এবং সাশ্রয়ী কোর্স',
    freeCourses: 'বিনামূল্যে সরকারি প্ল্যাটফর্ম',
    affordablePlatforms: 'সাশ্রয়ী শেখার প্ল্যাটফর্ম',
    exploreCourses: 'কোর্স অন্বেষণ করুন',
    
    // Projects
    projectsTitle: 'এই প্রকল্পগুলি তৈরি করুন',
    projectTip: 'গুরুত্বপূর্ণ পরামর্শ',
    projectTipText: 'প্রতিটি প্রকল্প GitHub-এ পুশ করুন এবং আপনার পোর্টফোলিওতে যোগ করুন!',
    
    // Chat
    typeMessage: 'আপনার প্রশ্ন টাইপ করুন...',
    chatPlaceholder: 'আপনার শেখার যাত্রা সম্পর্কে কিছু জিজ্ঞাসা করুন...',
    
    // Messages
    languageChanged: 'ভাষা পরিবর্তিত হয়েছে',
    loading: 'লোড হচ্ছে...',
    loadingContent: 'বিষয়বস্তু লোড হচ্ছে',
  },

  mr: {
    // मराठी (Marathi)
    // Navigation & Tabs
    overview: 'आढावा',
    skills: 'शिकण्याची कौशल्ये',
    roadmap: 'शिकण्याचा रोडमॅप',
    jobRoles: 'नोकरीच्या भूमिका',
    projects: 'प्रोजेक्ट कल्पना',
    resources: 'संसाधने',
    career: 'करिअर मार्ग',
    
    // Headers
    learningJourney: 'तुमचा शिकण्याचा प्रवास',
    careerGuidance: 'AI-आधारित करिअर मार्गदर्शन',
    
    // Buttons
    askMentor: 'AI मार्गदर्शकाला विचारा',
    sendMessage: 'संदेश पाठवा',
    backToDashboard: 'डॅशबोर्डवर परत',
    viewSchemes: 'सरकारी योजना',
    searchJobs: 'नोकरी शोधा',
    learningPlatforms: 'शिकण्याचे व्यासपीठ',
    
    // Labels
    yourLevel: 'तुमचा स्तर',
    learningMode: 'शिकण्याची पद्धत',
    language: 'भाषा',
    chatWithMentor: 'AI मार्गदर्शकाशी चॅट करा',
    
    // Career Overview
    careerOverview: 'करिअर मार्ग आढावा',
    skillsToLearn: 'तुम्हाला शिकावयाची कौशल्ये',
    projectIdeas: 'व्यावहारिक प्रोजेक्ट कल्पना',
    
    // Schemes
    schemesTitle: '🏛️ तुमच्यासाठी सरकारी योजना',
    schemesSubtitle: 'शिष्यवृत्ती, कौशल्य प्रशिक्षण आणि निधी पाहण्यासाठी क्लिक करा',
    eligibility: 'पात्रता',
    benefits: 'फायदे',
    applyNow: 'आता अर्ज करा',
    
    // Jobs
    jobsTitle: '💼 शीर्ष पोर्टलवर नोकरी शोधा',
    jobsSubtitle: 'तुमच्या कौशल्य स्तरासाठी पूर्व-भरलेले शोध',
    expectedSalary: 'अपेक्षित पगार',
    topLocations: 'प्रमुख ठिकाणे',
    searchOn: 'वर शोधा',
    
    // Learning
    learningTitle: '📚 शिकण्याचे व्यासपीठ',
    learningSubtitle: 'शीर्ष संस्थांकडून मोफत आणि परवडणारे अभ्यासक्रम',
    freeCourses: 'मोफत सरकारी व्यासपीठ',
    affordablePlatforms: 'परवडणारे शिकण्याचे व्यासपीठ',
    exploreCourses: 'अभ्यासक्रम एक्सप्लोर करा',
    
    // Projects
    projectsTitle: 'हे प्रोजेक्ट तयार करा',
    projectTip: 'महत्वाची टीप',
    projectTipText: 'प्रत्येक प्रोजेक्ट GitHub वर पुश करा आणि तुमच्या पोर्टफोलिओमध्ये जोडा!',
    
    // Chat
    typeMessage: 'तुमचा प्रश्न टाइप करा...',
    chatPlaceholder: 'तुमच्या शिकण्याच्या प्रवासाबद्दल काहीही विचारा...',
    
    // Messages
    languageChanged: 'भाषा बदलली',
    loading: 'लोड होत आहे...',
    loadingContent: 'सामग्री लोड होत आहे',
  },
}

// Helper function to get translation
export const t = (key, lang = 'en') => {
  return TRANSLATIONS[lang]?.[key] || TRANSLATIONS['en'][key] || key
}

// Helper function to get current language name
export const getLanguageName = (code) => {
  const languages = {
    en: { name: 'English', flag: '🇬🇧' },
    hi: { name: 'हिन्दी', flag: '🇮🇳' },
    ta: { name: 'தமிழ்', flag: '🇮🇳' },
    te: { name: 'తెలుగు', flag: '🇮🇳' },
    bn: { name: 'বাংলা', flag: '🇮🇳' },
    mr: { name: 'मराठी', flag: '🇮🇳' },
  }
  return languages[code] || languages['en']
}

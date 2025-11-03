// Smart India Configuration
// Comprehensive configuration for India-specific features

export const INDIA_CONFIG = {
  // Supported Indian Languages (with translations available)
  languages: [
    { code: 'en', name: 'English', native: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇮🇳' },
    { code: 'mr', name: 'Marathi', native: 'मराठी', flag: '🇮🇳' }
  ],

  // Government Schemes
  governmentSchemes: {
    skill: {
      pmkvy: {
        name: 'Pradhan Mantri Kaushal Vikas Yojana',
        shortName: 'PMKVY',
        url: 'https://www.pmkvyofficial.org',
        description: 'Skill training and certification program',
        eligibility: 'Indian citizens aged 18-45',
        benefits: ['Free skill training', 'Government certification', 'Job placement']
      },
      ddugky: {
        name: 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana',
        shortName: 'DDU-GKY',
        url: 'https://ddugky.gov.in',
        description: 'Rural youth skill development',
        eligibility: 'Rural poor youth aged 15-35',
        benefits: ['Free training', 'Placement guarantee', 'Post-placement support']
      },
      nas: {
        name: 'National Apprenticeship Scheme',
        shortName: 'NAS',
        url: 'https://apprenticeshipindia.org',
        description: 'Apprenticeship training',
        eligibility: '14+ years with basic education',
        benefits: ['Stipend', 'On-job training', 'Certificate']
      }
    },
    
    education: {
      nsp: {
        name: 'National Scholarship Portal',
        shortName: 'NSP',
        url: 'https://scholarships.gov.in',
        description: 'Central platform for scholarships',
        categories: ['Pre-matric', 'Post-matric', 'Merit-based']
      },
      swayam: {
        name: 'SWAYAM',
        url: 'https://swayam.gov.in',
        description: 'Free online courses by top universities',
        free: true
      },
      nptel: {
        name: 'NPTEL',
        url: 'https://nptel.ac.in',
        description: 'Technical education by IITs/IISc',
        free: true
      }
    },
    
    entrepreneurship: {
      startupIndia: {
        name: 'Startup India',
        url: 'https://www.startupindia.gov.in',
        description: 'Startup recognition and benefits',
        benefits: ['Tax exemption', 'IPR fast-track', 'Funding support', 'Networking']
      },
      mudra: {
        name: 'MUDRA Yojana',
        url: 'https://www.mudra.org.in',
        description: 'Micro financing for businesses',
        loanCategories: {
          shishu: 'Up to ₹50,000',
          kishore: '₹50,000 to ₹5 lakhs',
          tarun: '₹5 lakhs to ₹10 lakhs'
        }
      },
      standUpIndia: {
        name: 'Stand-Up India',
        url: 'https://www.standupmitra.in',
        description: 'Loans for SC/ST and women entrepreneurs',
        loanRange: '₹10 lakhs to ₹1 crore'
      },
      aim: {
        name: 'Atal Innovation Mission',
        url: 'https://aim.gov.in',
        description: 'Innovation and entrepreneurship',
        programs: ['Atal Tinkering Labs', 'Atal Incubation Centers']
      }
    },
    
    women: {
      betiPadhao: {
        name: 'Beti Bachao Beti Padhao',
        url: 'https://wcd.nic.in/bbbp-schemes',
        description: 'Girls education and empowerment'
      },
      womenEntrepreneurship: {
        name: 'Women Entrepreneurship Platform',
        url: 'https://wep.gov.in',
        description: 'Support for women entrepreneurs'
      }
    }
  },

  // Indian Job Portals
  jobPortals: [
    { 
      name: 'Naukri.com', 
      url: 'https://www.naukri.com',
      type: 'General',
      popular: true
    },
    { 
      name: 'Internshala', 
      url: 'https://internshala.com',
      type: 'Internships & Entry-level',
      popular: true
    },
    { 
      name: 'LinkedIn India', 
      url: 'https://www.linkedin.com/jobs',
      type: 'Professional Network',
      popular: true
    },
    { 
      name: 'Indeed India', 
      url: 'https://www.indeed.co.in',
      type: 'General'
    },
    { 
      name: 'AngelList India', 
      url: 'https://angel.co/india',
      type: 'Startups'
    },
    { 
      name: 'Instahyre', 
      url: 'https://www.instahyre.com',
      type: 'Tech Jobs'
    },
    { 
      name: 'Shine.com', 
      url: 'https://www.shine.com',
      type: 'General'
    },
    { 
      name: 'Freshersworld', 
      url: 'https://www.freshersworld.com',
      type: 'Freshers'
    }
  ],

  // Indian Learning Platforms
  learningPlatforms: {
    government: [
      { name: 'SWAYAM', url: 'https://swayam.gov.in', free: true },
      { name: 'NPTEL', url: 'https://nptel.ac.in', free: true },
      { name: 'e-PG Pathshala', url: 'https://epgp.inflibnet.ac.in', free: true },
      { name: 'National Digital Library', url: 'https://ndl.iitkgp.ac.in', free: true }
    ],
    private: [
      { name: 'BYJU\'S', url: 'https://byjus.com' },
      { name: 'Unacademy', url: 'https://unacademy.com' },
      { name: 'UpGrad', url: 'https://www.upgrad.com' },
      { name: 'Great Learning', url: 'https://www.greatlearning.in' },
      { name: 'Coursera India', url: 'https://www.coursera.org/india' }
    ]
  },

  // Top Indian Companies by Sector
  companies: {
    it: ['TCS', 'Infosys', 'Wipro', 'HCL Technologies', 'Tech Mahindra', 'LTI Mindtree'],
    startups: ['Flipkart', 'Paytm', 'Zomato', 'Swiggy', 'CRED', 'PhonePe', 'Razorpay', 'Meesho'],
    edtech: ['BYJU\'S', 'Unacademy', 'upGrad', 'Vedantu', 'PhysicsWallah'],
    fintech: ['Paytm', 'PhonePe', 'CRED', 'Razorpay', 'BharatPe', 'Groww', 'Zerodha'],
    ecommerce: ['Flipkart', 'Amazon India', 'Myntra', 'Meesho', 'Snapdeal'],
    automotive: ['Tata Motors', 'Mahindra', 'Maruti Suzuki', 'Ola Electric'],
    consulting: ['Deloitte India', 'EY India', 'PwC India', 'KPMG India']
  },

  // Major Indian Tech Hubs
  techHubs: [
    { 
      city: 'Bengaluru', 
      state: 'Karnataka',
      known_for: 'IT Capital of India',
      major_companies: ['Infosys', 'Wipro', 'Flipkart', 'Amazon']
    },
    { 
      city: 'Hyderabad', 
      state: 'Telangana',
      known_for: 'Cyberabad',
      major_companies: ['Google', 'Microsoft', 'Amazon', 'TCS']
    },
    { 
      city: 'Pune', 
      state: 'Maharashtra',
      known_for: 'IT & Manufacturing',
      major_companies: ['Infosys', 'Wipro', 'TCS', 'Persistent']
    },
    { 
      city: 'Gurugram', 
      state: 'Haryana',
      known_for: 'Startup Hub',
      major_companies: ['Zomato', 'Paytm', 'OYO', 'Grofers']
    },
    { 
      city: 'Noida', 
      state: 'Uttar Pradesh',
      known_for: 'Tech & BPO',
      major_companies: ['HCL', 'TCS', 'Samsung']
    },
    { 
      city: 'Chennai', 
      state: 'Tamil Nadu',
      known_for: 'Manufacturing & IT',
      major_companies: ['TCS', 'Cognizant', 'Infosys', 'Ford']
    },
    { 
      city: 'Mumbai', 
      state: 'Maharashtra',
      known_for: 'Fintech Hub',
      major_companies: ['Reliance', 'HDFC', 'ICICI', 'TCS']
    }
  ],

  // Salary Ranges (in INR per annum)
  salaryRanges: {
    fresher: { min: 300000, max: 600000, avg: 400000 },
    junior: { min: 600000, max: 1200000, avg: 800000 },
    mid: { min: 1200000, max: 2500000, avg: 1800000 },
    senior: { min: 2500000, max: 5000000, avg: 3500000 },
    lead: { min: 5000000, max: 10000000, avg: 7000000 }
  },

  // Popular Entrance Exams
  entranceExams: {
    engineering: ['JEE Main', 'JEE Advanced', 'BITSAT', 'VITEEE', 'SRMJEEE'],
    management: ['CAT', 'XAT', 'SNAP', 'NMAT', 'MAT'],
    government: ['UPSC', 'SSC', 'Bank PO', 'Railway', 'IBPS'],
    gate: ['GATE CS', 'GATE EC', 'GATE ME', 'GATE EE']
  },

  // Top Universities
  universities: {
    iit: ['IIT Bombay', 'IIT Delhi', 'IIT Madras', 'IIT Kanpur', 'IIT Kharagpur'],
    nit: ['NIT Trichy', 'NIT Warangal', 'NIT Surathkal', 'NIT Calicut'],
    iiit: ['IIIT Hyderabad', 'IIIT Bangalore', 'IIIT Delhi'],
    iim: ['IIM Ahmedabad', 'IIM Bangalore', 'IIM Calcutta'],
    bits: ['BITS Pilani', 'BITS Goa', 'BITS Hyderabad']
  },

  // Digital India Integration
  digitalIndia: {
    digilocker: {
      name: 'DigiLocker',
      url: 'https://digilocker.gov.in',
      purpose: 'Store and share documents digitally'
    },
    umang: {
      name: 'UMANG',
      url: 'https://web.umang.gov.in',
      purpose: 'Unified government services app'
    },
    cowin: {
      name: 'Co-WIN',
      url: 'https://www.cowin.gov.in',
      purpose: 'Vaccination certificates'
    }
  },

  // Currency
  currency: {
    symbol: '₹',
    code: 'INR',
    format: (amount) => {
      // Indian number formatting (lakhs, crores)
      if (amount >= 10000000) {
        return `₹${(amount / 10000000).toFixed(2)} Cr`
      } else if (amount >= 100000) {
        return `₹${(amount / 100000).toFixed(2)} L`
      } else {
        return `₹${amount.toLocaleString('en-IN')}`
      }
    }
  },

  // Regional Focus Areas
  ruralFocus: {
    connectivity: 'Optimized for 2G/3G networks',
    languages: 'Available in 10+ Indian languages',
    affordability: 'Free tier for rural students',
    offline: 'Progressive Web App with offline support'
  }
}

export default INDIA_CONFIG

// Named exports for easier imports
export const SUPPORTED_LANGUAGES = INDIA_CONFIG.languages

export const GOVERNMENT_SCHEMES = [
  {
    id: 'pmkvy',
    name: 'PMKVY',
    fullName: 'Pradhan Mantri Kaushal Vikas Yojana',
    category: 'skill-training',
    ministry: 'Ministry of Skill Development & Entrepreneurship',
    description: 'Free skill training and certification program for youth',
    url: 'https://www.pmkvyofficial.org',
    eligibility: ['Any Indian citizen aged 15-45', 'School dropout or unemployed youth', 'Students wanting to learn industry skills', 'No minimum qualification required'],
    benefits: ['100% Free training', 'Government-recognized certificate', 'Job placement assistance', 'Training allowance provided'],
    applicableFor: 'Perfect for students learning programming, web development, mobile development, data science, and other tech skills',
    popular: true
  },
  {
    id: 'nsp',
    name: 'NSP',
    fullName: 'National Scholarship Portal',
    category: 'scholarship',
    ministry: 'Ministry of Electronics & IT',
    description: 'One-stop solution for scholarships across various schemes',
    url: 'https://scholarships.gov.in',
    eligibility: ['Students from Class 11 to Post Graduation', 'Family income below specified limit', 'Minimum 50% marks in previous exam', 'Indian citizen studying in India'],
    benefits: ['Financial assistance for education', 'Direct benefit transfer to bank', 'Multiple scholarship schemes', 'Covers tuition and living expenses'],
    applicableFor: 'Any student pursuing technical education, engineering, computer science, or skill development courses',
    popular: true
  },
  {
    id: 'startup-india',
    name: 'Startup India',
    fullName: 'Startup India Initiative',
    category: 'entrepreneurship',
    ministry: 'Department for Promotion of Industry and Internal Trade',
    description: 'Support for Indian startups through funding, mentorship, and resources',
    url: 'https://www.startupindia.gov.in',
    eligibility: ['Incorporated as Private Limited or LLP', 'Up to 10 years old', 'Annual turnover under ₹100 Cr'],
    benefits: ['Tax exemptions', 'Easier compliance', 'Funding support', 'IPR benefits'],
    popular: true
  },
  {
    id: 'mudra',
    name: 'MUDRA Loan',
    fullName: 'Micro Units Development & Refinance Agency',
    category: 'entrepreneurship',
    ministry: 'Ministry of Finance',
    description: 'Loans up to ₹10 lakhs for micro-enterprises',
    url: 'https://www.mudra.org.in',
    eligibility: ['Small business owners', 'Entrepreneurs', 'Self-employed individuals'],
    benefits: ['Loans up to ₹10 lakhs', 'No collateral required', 'Low interest rates']
  },
  {
    id: 'standup-india',
    name: 'Stand-Up India',
    fullName: 'Stand-Up India Scheme',
    category: 'entrepreneurship',
    ministry: 'Ministry of Finance',
    description: 'Bank loans for SC/ST and women entrepreneurs',
    url: 'https://www.standupmitra.in',
    eligibility: ['SC/ST/Women entrepreneurs', 'Age 18 years or above', 'New enterprise in manufacturing/services/trading'],
    benefits: ['Loans between ₹10 lakh to ₹1 crore', 'Lower interest rates', 'Handholding support']
  },
  {
    id: 'ddu-gky',
    name: 'DDU-GKY',
    fullName: 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana',
    category: 'employment',
    ministry: 'Ministry of Rural Development',
    description: 'Rural youth skill development and placement',
    url: 'https://ddugky.gov.in',
    eligibility: ['Rural poor youth aged 15-35', 'Below poverty line families', 'Minimum Class 5 pass'],
    benefits: ['Free residential training', 'Placement assistance', 'Post-placement support']
  },
  {
    id: 'nap',
    name: 'NAP',
    fullName: 'National Apprenticeship Promotion Scheme',
    category: 'employment',
    ministry: 'Ministry of Skill Development & Entrepreneurship',
    description: 'Apprenticeship opportunities with stipend support',
    url: 'https://apprenticeshipindia.gov.in',
    eligibility: ['ITI pass or Class 10/12 pass', 'Age 14 years or above', 'Indian citizen'],
    benefits: ['Monthly stipend', 'On-the-job training', 'Industry exposure']
  },
  {
    id: 'aim',
    name: 'AIM',
    fullName: 'Atal Innovation Mission',
    category: 'entrepreneurship',
    ministry: 'NITI Aayog',
    description: 'Innovation and entrepreneurship ecosystem',
    url: 'https://aim.gov.in',
    eligibility: ['Students, innovators, startups', 'Schools, colleges, incubators', 'Any age group'],
    benefits: ['Funding for innovation', 'Atal Tinkering Labs', 'Mentorship programs']
  }
]

export const JOB_PORTALS = [
  {
    id: 'naukri',
    name: 'Naukri.com',
    url: 'https://www.naukri.com/',
    description: "India's #1 job portal with 75Mn+ registered users",
    popular: true,
    features: ['Largest database', 'Resume services', 'Salary insights', 'Company reviews']
  },
  {
    id: 'internshala',
    name: 'Internshala',
    url: 'https://internshala.com/',
    description: 'Best platform for internships and fresher jobs',
    popular: true,
    features: ['Internships', 'Fresher jobs', 'Online trainings', 'Verified companies']
  },
  {
    id: 'linkedin-india',
    name: 'LinkedIn India',
    url: 'https://www.linkedin.com/jobs/search/?keywords=',
    description: 'Professional networking and job search',
    features: ['Professional network', 'Company insights', 'Skill assessments', 'Easy apply']
  },
  {
    id: 'angellist',
    name: 'AngelList India',
    url: 'https://angel.co/jobs?location=India&q=',
    description: 'Startup jobs and equity opportunities',
    features: ['Startup focus', 'Equity options', 'Direct founder connect', 'Remote roles']
  },
  {
    id: 'indeed-india',
    name: 'Indeed India',
    url: 'https://in.indeed.com/jobs?q=',
    description: 'Global job search engine with Indian listings',
    features: ['Company reviews', 'Salary comparisons', 'Resume upload', 'Job alerts']
  },
  {
    id: 'shine',
    name: 'Shine.com',
    url: 'https://www.shine.com/job-search/',
    description: 'Indian job portal for experienced professionals',
    features: ['Career advice', 'Resume writing', 'Interview tips', 'Industry insights']
  }
]

export const LEARNING_PLATFORMS = [
  {
    id: 'swayam',
    name: 'SWAYAM',
    url: 'https://swayam.gov.in',
    description: 'Free online courses by Government of India - IITs, IIMs, Central Universities',
    free: true,
    government: true,
    features: ['100% Free', 'Government-recognized certificates', '2000+ courses', 'Video lectures', 'Discussion forums']
  },
  {
    id: 'nptel',
    name: 'NPTEL',
    url: 'https://nptel.ac.in',
    description: 'Free IIT/IISc faculty video lectures on engineering and sciences',
    free: true,
    government: true,
    features: ['100% Free', 'IIT/IISc professors', 'Engineering focus', 'Certification exams', '3000+ courses']
  },
  {
    id: 'coursera-india',
    name: 'Coursera India',
    url: 'https://www.coursera.org/search?query=',
    description: 'International courses with Indian pricing and financial aid',
    free: false,
    features: ['Indian pricing', 'Financial aid available', 'University degrees', 'Professional certificates']
  },
  {
    id: 'udemy-india',
    name: 'Udemy India',
    url: 'https://www.udemy.com/courses/search/?q=',
    description: 'Affordable courses in INR with frequent discounts',
    free: false,
    features: ['₹ INR pricing', 'Lifetime access', 'Frequent sales', 'Mobile app', 'Certificate of completion']
  },
  {
    id: 'edx',
    name: 'edX',
    url: 'https://www.edx.org',
    description: 'Free courses from top universities, pay for certificates',
    free: true,
    features: ['Free audit option', 'University partnerships', 'MicroMasters', 'Professional certificates']
  }
]

export const REGIONAL_JOB_HUBS = [
  { city: 'Bengaluru', state: 'Karnataka', industries: ['IT Services', 'Startups', 'E-commerce', 'Deep Tech'] },
  { city: 'Hyderabad', state: 'Telangana', industries: ['IT Services', 'Pharma', 'Biotech', 'Cloud Computing'] },
  { city: 'Pune', state: 'Maharashtra', industries: ['IT Services', 'Automotive', 'Manufacturing', 'EdTech'] },
  { city: 'NCR (Gurgaon/Noida)', state: 'Delhi/Haryana/UP', industries: ['IT Services', 'BPO', 'E-commerce', 'Consulting'] },
  { city: 'Chennai', state: 'Tamil Nadu', industries: ['IT Services', 'Automotive', 'Hardware', 'Manufacturing'] },
  { city: 'Mumbai', state: 'Maharashtra', industries: ['FinTech', 'Media', 'Entertainment', 'Consulting'] },
  { city: 'Kolkata', state: 'West Bengal', industries: ['IT Services', 'Manufacturing', 'Retail', 'Logistics'] },
  { city: 'Ahmedabad', state: 'Gujarat', industries: ['Manufacturing', 'Pharma', 'Textiles', 'Trading'] }
]

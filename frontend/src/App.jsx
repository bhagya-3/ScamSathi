
import { useState } from 'react'
import './App.css'

const API = import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://127.0.0.1:8001' : '')

const samples = [
  {
    title: 'Bank OTP scam',
    category: 'Bank impersonation',
    text: 'Your bank account will be blocked. Call customer care and share your OTP immediately.'
  },
  {
    title: 'Fake KYC update',
    category: 'Phishing message',
    text: 'Your KYC has expired. Click here to update your details immediately or your account will be suspended.'
  },
  {
    title: 'Remote access scam',
    category: 'Remote access',
    text: 'I am calling from bank customer care. Install AnyDesk so I can help resolve your banking issue.'
  }
]

const translations = {
  English: {
    subtitle: 'Your personal digital safety companion',
    digitalShield: 'YOUR DIGITAL SHIELD',
    welcome: 'Stay one step ahead of scams.',
    description: 'Understand suspicious calls and messages before they put you at risk.',
    scanner: 'Message Scanner',
    talk: 'Talk to ScamSathi',
    practice: 'Scam Practice Lab',
    inputTitle: 'Check a suspicious message',
    inputDescription: 'Paste an SMS, WhatsApp message, email or something someone told you on a call.',
    placeholder: 'Paste your suspicious message here...',
    analyze: 'Analyze message',
    analyzing: 'Analyzing...',
    voice: 'Speak instead',
    clear: 'Clear',
    safe: 'Your safety matters',
    safeDescription: 'Never share your OTP, UPI PIN or banking password with anyone.',
    risk: 'Risk assessment',
    findings: 'Warning signs detected',
    actions: 'What you should do',
    practiceDescription: 'Learn to recognize common fraud techniques through interactive examples.',
    empty: 'Your analysis will appear here',
    emptyDescription: 'Submit a suspicious message to see its risk assessment and safety recommendations.',
    criticalRisk: 'Critical risk',
    lowRisk: 'Low risk',
    mediumRisk: 'Medium risk',
    highRisk: 'High risk',
    unclearRisk: 'Unclear',
    lowDescription: 'No known warning patterns were detected. This does not guarantee safety.',
    suspiciousDescription: 'This message contains suspicious patterns. Be careful.',
    evidence: 'Evidence:',
    noFindings: 'No matching warning patterns were found. This does not guarantee the message is safe.',
    otpCategory: 'OTP request',
    urgentCategory: 'Urgent threat',
    bankCategory: 'Bank impersonation',
    paymentCategory: 'Suspicious payment request',
    linkCategory: 'Suspicious link',
    remoteCategory: 'Remote access request',
    personalCategory: 'Personal information request',
    action1: 'Never share your OTP, UPI PIN, password or banking credentials.',
    action2: 'Do not click suspicious links or install apps requested by unknown callers.',
    action3: 'Contact your bank using its official app or verified phone number.',
    workspace: 'WORKSPACE',
    protection: 'Protection active',
    kicker: 'YOUR DIGITAL SAFETY COMPANION',
    messageAnalysis: 'Message analysis',
    checkContent: 'Check suspicious content',
    voiceAssistance: 'Voice assistance',
    speakLanguage: 'Speak in your language',
    fraudAwareness: 'Fraud awareness',
    learnScams: 'Learn to recognize scams',
    patternCheck: 'MESSAGE SECURITY CHECK',
    characters: 'characters',
    privacy: 'Your message is analyzed for suspicious patterns.',
    emptyTip: 'Your safety starts with awareness',
    checking: 'Analyzing your message...',
    reviewing: 'Checking for suspicious patterns',
    complete: 'Analysis complete',
    detectedLevel: 'DETECTED RISK LEVEL',
    listen: 'Listen to safety advice',
    disclaimer: 'Preliminary rule-based warning, not proof of fraud. A Low result does not guarantee safety.',
    voiceKicker: 'VOICE-POWERED SAFETY',
    tellMe: 'Tell me what happened',
    voiceDescription: 'Describe a suspicious call or message. ScamSathi will help you identify warning signs.',
    speakingIn: 'Speaking in',
    listeningNow: 'Listening...',
    tapSpeak: 'Tap to speak',
    orType: 'OR TYPE YOUR MESSAGE',
    talkPlaceholder: 'Describe the suspicious call or message...',
    checkSituation: 'Check my situation',
    learnExample: 'LEARN THROUGH EXAMPLES',
    spotScam: 'Can you spot the scam?',
    scenario: 'SCENARIO',
    analyzeExample: 'Practice this example',
    safetyTag: 'STAY ALERT',
    footer: 'Pause. Verify. Stay safe.',
    think: 'Think before you click.',
    motto: 'Pause. Verify. Stay safe.',
    selectLanguage: 'Select language',
    transcript: 'Recognized speech — review and correct before analysis',
    confirmTranscript: 'Analyze confirmed message',
    clarification: 'ScamSathi needs more information',
    unclearMessage: 'The available information is insufficient. This does not mean the situation is safe.',
    practiceQuestion: 'What should you do in this situation?',
    optionA: 'Share the requested OTP',
    optionB: 'Stop and verify through official bank channels',
    optionC: 'Install the app requested by the caller',
    correct: 'Correct! Never share OTPs or install remote-access apps at an unknown caller’s request.',
    incorrect: 'Not quite. Never share OTPs or banking credentials. Verify independently through official channels.',
    nextScenario: 'Try another scenario',
    score: 'Your practice score',
    correctAnswer: 'Correct answer',
    voiceUnavailable: 'Voice recognition is unavailable in this browser. Please type your message.',
    voiceError: 'Speech could not be recognized. Please try again or type your message.',
    connectionError: 'Could not connect to ScamSathi. Check that the backend is running.',
    emptyError: 'Please enter or speak a message first.'
  },

  Hindi: {
    subtitle: 'आपका डिजिटल सुरक्षा साथी',
    digitalShield: 'आपकी डिजिटल सुरक्षा ढाल',
    welcome: 'धोखाधड़ी से एक कदम आगे रहें।',
    description: 'संदिग्ध कॉल और संदेशों को समझें और सुरक्षित रहें।',
    scanner: 'संदेश स्कैनर',
    talk: 'ScamSathi से बात करें',
    practice: 'स्कैम अभ्यास लैब',
    inputTitle: 'संदिग्ध संदेश की जाँच करें',
    inputDescription: 'SMS, WhatsApp संदेश, ईमेल या कॉल पर कही गई बात यहाँ लिखें।',
    placeholder: 'अपना संदिग्ध संदेश यहाँ लिखें...',
    analyze: 'संदेश की जाँच करें',
    analyzing: 'जाँच हो रही है...',
    voice: 'बोलकर बताएं',
    clear: 'साफ़ करें',
    safe: 'आपकी सुरक्षा महत्वपूर्ण है',
    safeDescription: 'किसी के साथ OTP, UPI PIN या बैंक पासवर्ड साझा न करें।',
    risk: 'जोखिम का आकलन',
    findings: 'पहचाने गए खतरे',
    actions: 'आपको क्या करना चाहिए',
    practiceDescription: 'इंटरैक्टिव उदाहरणों से धोखाधड़ी पहचानना सीखें।',
    empty: 'आपका विश्लेषण यहाँ दिखाई देगा',
    emptyDescription: 'जोखिम और सुरक्षा सुझाव देखने के लिए कोई संदिग्ध संदेश भेजें।',
    criticalRisk: 'अत्यधिक गंभीर जोखिम',
    lowRisk: 'कम जोखिम',
    mediumRisk: 'मध्यम जोखिम',
    highRisk: 'उच्च जोखिम',
    unclearRisk: 'स्पष्ट नहीं',
    lowDescription: 'खतरे के कोई ज्ञात संकेत नहीं मिले। इसका मतलब यह नहीं है कि संदेश सुरक्षित है।',
    suspiciousDescription: 'इस संदेश में संदिग्ध संकेत हैं। सावधान रहें।',
    evidence: 'सबूत:',
    noFindings: 'खतरे के कोई मिलते-जुलते संकेत नहीं मिले। इसका मतलब यह नहीं है कि संदेश सुरक्षित है।',
    otpCategory: 'OTP माँगना',
    urgentCategory: 'जल्दबाज़ी या धमकी',
    bankCategory: 'बैंक अधिकारी बनकर धोखा',
    paymentCategory: 'संदिग्ध भुगतान की माँग',
    linkCategory: 'संदिग्ध लिंक',
    remoteCategory: 'दूर से डिवाइस चलाने की माँग',
    personalCategory: 'निजी जानकारी माँगना',
    action1: 'अपना OTP, UPI PIN, पासवर्ड या बैंक की जानकारी साझा न करें।',
    action2: 'संदिग्ध लिंक पर क्लिक न करें और अनजान व्यक्ति के कहने पर ऐप इंस्टॉल न करें।',
    action3: 'बैंक से केवल आधिकारिक ऐप या सत्यापित फोन नंबर से संपर्क करें।',
    workspace: 'कार्यस्थल',
    protection: 'सुरक्षा सक्रिय है',
    kicker: 'आपका डिजिटल सुरक्षा साथी',
    messageAnalysis: 'संदेश विश्लेषण',
    checkContent: 'संदिग्ध संदेश की जाँच करें',
    voiceAssistance: 'आवाज़ से सहायता',
    speakLanguage: 'अपनी भाषा में बोलें',
    fraudAwareness: 'धोखाधड़ी जागरूकता',
    learnScams: 'धोखाधड़ी पहचानना सीखें',
    patternCheck: 'संदेश सुरक्षा जाँच',
    characters: 'अक्षर',
    privacy: 'आपके संदेश में संदिग्ध संकेतों की जाँच की जाती है।',
    emptyTip: 'आपकी सुरक्षा जागरूकता से शुरू होती है',
    checking: 'आपके संदेश की जाँच हो रही है...',
    reviewing: 'संदिग्ध संकेतों की जाँच की जा रही है',
    complete: 'जाँच पूरी हुई',
    detectedLevel: 'पहचाना गया जोखिम स्तर',
    listen: 'सुरक्षा सलाह सुनें',
    disclaimer: 'नियम-आधारित शुरुआती चेतावनी, धोखाधड़ी का प्रमाण नहीं। कम जोखिम का मतलब पूरी सुरक्षा नहीं है।',
    voiceKicker: 'आवाज़ से डिजिटल सुरक्षा',
    tellMe: 'बताइए, क्या हुआ?',
    voiceDescription: 'किसी संदिग्ध कॉल या संदेश के बारे में बताएं। ScamSathi खतरे के संकेत पहचानने में मदद करेगा।',
    speakingIn: 'बोलने की भाषा',
    listeningNow: 'सुन रहा है...',
    tapSpeak: 'बोलने के लिए दबाएं',
    orType: 'या अपना संदेश लिखें',
    talkPlaceholder: 'संदिग्ध कॉल या संदेश का विवरण लिखें...',
    checkSituation: 'मेरी स्थिति की जाँच करें',
    learnExample: 'उदाहरणों से सीखें',
    spotScam: 'क्या आप धोखाधड़ी पहचान सकते हैं?',
    scenario: 'परिदृश्य',
    analyzeExample: 'इस उदाहरण का अभ्यास करें',
    safetyTag: 'सतर्क रहें',
    footer: 'रुकें। जाँचें। सुरक्षित रहें।',
    think: 'क्लिक करने से पहले सोचें।',
    motto: 'रुकें। जाँचें। सुरक्षित रहें।',
    selectLanguage: 'भाषा चुनें',
    transcript: 'पहचानी गई आवाज़ — जाँचें और सुधारें',
    confirmTranscript: 'संदेश की जाँच करें',
    clarification: 'ScamSathi को और जानकारी चाहिए',
    unclearMessage: 'जानकारी पर्याप्त नहीं है। इसका मतलब यह नहीं है कि स्थिति सुरक्षित है।',
    practiceQuestion: 'इस स्थिति में आपको क्या करना चाहिए?',
    optionA: 'माँगा गया OTP साझा करें',
    optionB: 'रुकें और बैंक के आधिकारिक माध्यम से जाँचें',
    optionC: 'कॉलर के कहने पर ऐप इंस्टॉल करें',
    correct: 'सही! OTP साझा न करें और अनजान व्यक्ति के कहने पर रिमोट एक्सेस ऐप इंस्टॉल न करें।',
    incorrect: 'यह सही नहीं है। OTP या बैंकिंग जानकारी साझा न करें। आधिकारिक माध्यम से जाँच करें।',
    nextScenario: 'अगला उदाहरण आज़माएं',
    score: 'आपका अभ्यास स्कोर',
    correctAnswer: 'सही जवाब',
    voiceUnavailable: 'इस ब्राउज़र में आवाज़ पहचान उपलब्ध नहीं है। कृपया संदेश लिखें।',
    voiceError: 'आवाज़ पहचानी नहीं जा सकी। फिर कोशिश करें या संदेश लिखें।',
    connectionError: 'ScamSathi से कनेक्ट नहीं हो सका। बैकएंड चालू है या नहीं जाँचें।',
    emptyError: 'कृपया पहले कोई संदेश लिखें या बोलें।'
  },

  Gujarati: {
    subtitle: 'તમારો વ્યક્તિગત ડિજિટલ સુરક્ષા સાથી',
    digitalShield: 'તમારી ડિજિટલ સુરક્ષા ઢાલ',
    welcome: 'છેતરપિંડીથી એક પગલું આગળ રહો.',
    description: 'શંકાસ્પદ કૉલ અને સંદેશાઓને સમજો અને સુરક્ષિત રહો.',
    scanner: 'સંદેશ સ્કેનર',
    talk: 'ScamSathi સાથે વાત કરો',
    practice: 'સ્કેમ પ્રેક્ટિસ લેબ',
    inputTitle: 'શંકાસ્પદ સંદેશ તપાસો',
    inputDescription: 'SMS, WhatsApp, ઈમેલ અથવા કૉલ પર કહેવાયેલી વાત અહીં લખો.',
    placeholder: 'તમારો શંકાસ્પદ સંદેશ અહીં લખો...',
    analyze: 'સંદેશ તપાસો',
    analyzing: 'તપાસ ચાલુ છે...',
    voice: 'બોલીને જણાવો',
    clear: 'સાફ કરો',
    safe: 'તમારી સુરક્ષા મહત્વપૂર્ણ છે',
    safeDescription: 'તમારો OTP, UPI PIN અથવા બેંક પાસવર્ડ કોઈની સાથે શેર કરશો નહીં.',
    risk: 'જોખમનું મૂલ્યાંકન',
    findings: 'શોધાયેલા જોખમના સંકેતો',
    actions: 'તમારે શું કરવું જોઈએ',
    practiceDescription: 'ઇન્ટરેક્ટિવ ઉદાહરણો દ્વારા છેતરપિંડી ઓળખતા શીખો.',
    empty: 'તમારું વિશ્લેષણ અહીં દેખાશે',
    emptyDescription: 'જોખમ અને સુરક્ષા સૂચનો જોવા માટે શંકાસ્પદ સંદેશ મોકલો.',
    criticalRisk: 'અતિ ગંભીર જોખમ',
    lowRisk: 'ઓછું જોખમ',
    mediumRisk: 'મધ્યમ જોખમ',
    highRisk: 'ઊંચું જોખમ',
    unclearRisk: 'સ્પષ્ટ નથી',
    lowDescription: 'જોખમના જાણીતા સંકેતો મળ્યા નથી. આનો અર્થ સંદેશ સુરક્ષિત છે એવો નથી.',
    suspiciousDescription: 'આ સંદેશમાં શંકાસ્પદ સંકેતો છે. સાવચેત રહો.',
    evidence: 'પુરાવો:',
    noFindings: 'જોખમના જાણીતા સંકેતો મળ્યા નથી. આનો અર્થ સંદેશ સુરક્ષિત છે એવો નથી.',
    otpCategory: 'OTP માંગવામાં આવ્યો',
    urgentCategory: 'તાકીદ અથવા ધમકી',
    bankCategory: 'બેંક અધિકારી બનીને છેતરપિંડી',
    paymentCategory: 'શંકાસ્પદ ચુકવણીની માંગ',
    linkCategory: 'શંકાસ્પદ લિંક',
    remoteCategory: 'દૂરથી ડિવાઇસ ચલાવવાની માંગ',
    personalCategory: 'વ્યક્તિગત માહિતીની માંગ',
    action1: 'તમારો OTP, UPI PIN, પાસવર્ડ અથવા બેંકિંગ વિગતો શેર કરશો નહીં.',
    action2: 'શંકાસ્પદ લિંક પર ક્લિક કરશો નહીં અને અજાણ્યા વ્યક્તિના કહેવાથી એપ ઇન્સ્ટોલ કરશો નહીં.',
    action3: 'તમારી બેંકનો સંપર્ક ફક્ત સત્તાવાર એપ અથવા ચકાસેલા ફોન નંબર દ્વારા કરો.',
    workspace: 'કાર્યસ્થળ',
    protection: 'સુરક્ષા સક્રિય છે',
    kicker: 'તમારો ડિજિટલ સુરક્ષા સાથી',
    messageAnalysis: 'સંદેશ વિશ્લેષણ',
    checkContent: 'શંકાસ્પદ સામગ્રી તપાસો',
    voiceAssistance: 'અવાજ દ્વારા સહાય',
    speakLanguage: 'તમારી ભાષામાં બોલો',
    fraudAwareness: 'છેતરપિંડી જાગૃતિ',
    learnScams: 'છેતરપિંડી ઓળખતા શીખો',
    patternCheck: 'સંદેશ સુરક્ષા તપાસ',
    characters: 'અક્ષરો',
    privacy: 'તમારા સંદેશમાં શંકાસ્પદ સંકેતોની તપાસ થાય છે.',
    emptyTip: 'તમારી સુરક્ષા જાગૃતિથી શરૂ થાય છે',
    checking: 'તમારા સંદેશની તપાસ થઈ રહી છે...',
    reviewing: 'શંકાસ્પદ સંકેતો તપાસવામાં આવી રહ્યા છે',
    complete: 'તપાસ પૂર્ણ થઈ',
    detectedLevel: 'શોધાયેલ જોખમનું સ્તર',
    listen: 'સુરક્ષા સલાહ સાંભળો',
    disclaimer: 'નિયમ-આધારિત પ્રાથમિક ચેતવણી, છેતરપિંડીનો પુરાવો નથી. ઓછું જોખમ એટલે સંપૂર્ણ સુરક્ષા નથી.',
    voiceKicker: 'અવાજ દ્વારા ડિજિટલ સુરક્ષા',
    tellMe: 'શું થયું તે જણાવો',
    voiceDescription: 'શંકાસ્પદ કૉલ અથવા સંદેશ વિશે જણાવો. ScamSathi જોખમના સંકેતો ઓળખવામાં મદદ કરશે.',
    speakingIn: 'બોલવાની ભાષા',
    listeningNow: 'સાંભળી રહ્યું છે...',
    tapSpeak: 'બોલવા માટે દબાવો',
    orType: 'અથવા તમારો સંદેશ લખો',
    talkPlaceholder: 'શંકાસ્પદ કૉલ અથવા સંદેશનું વર્ણન કરો...',
    checkSituation: 'મારી સ્થિતિ તપાસો',
    learnExample: 'ઉદાહરણો દ્વારા શીખો',
    spotScam: 'શું તમે છેતરપિંડી ઓળખી શકો છો?',
    scenario: 'પરિસ્થિતિ',
    analyzeExample: 'આ ઉદાહરણની પ્રેક્ટિસ કરો',
    safetyTag: 'સાવચેત રહો',
    footer: 'થોભો. ચકાસો. સુરક્ષિત રહો.',
    think: 'ક્લિક કરતાં પહેલાં વિચારો.',
    motto: 'થોભો. ચકાસો. સુરક્ષિત રહો.',
    selectLanguage: 'ભાષા પસંદ કરો',
    transcript: 'ઓળખાયેલ અવાજ — તપાસો અને સુધારો',
    confirmTranscript: 'સંદેશની તપાસ કરો',
    clarification: 'ScamSathi ને વધુ માહિતી જોઈએ છે',
    unclearMessage: 'મળેલી માહિતી પૂરતી નથી. આનો અર્થ પરિસ્થિતિ સુરક્ષિત છે એવો નથી.',
    practiceQuestion: 'આ પરિસ્થિતિમાં તમારે શું કરવું જોઈએ?',
    optionA: 'માંગવામાં આવેલ OTP શેર કરો',
    optionB: 'થોભો અને બેંકના સત્તાવાર માધ્યમથી ચકાસો',
    optionC: 'કૉલ કરનારના કહેવાથી એપ ઇન્સ્ટોલ કરો',
    correct: 'સાચું! OTP શેર કરશો નહીં અને અજાણ્યા વ્યક્તિના કહેવાથી રિમોટ ઍક્સેસ એપ ઇન્સ્ટોલ કરશો નહીં.',
    incorrect: 'આ સાચું નથી. OTP અથવા બેંકિંગ વિગતો શેર કરશો નહીં. સત્તાવાર માધ્યમથી ચકાસો.',
    nextScenario: 'આગળનું ઉદાહરણ અજમાવો',
    score: 'તમારો પ્રેક્ટિસ સ્કોર',
    correctAnswer: 'સાચો જવાબ',
    voiceUnavailable: 'આ બ્રાઉઝરમાં અવાજ ઓળખ ઉપલબ્ધ નથી. કૃપા કરીને સંદેશ લખો.',
    voiceError: 'અવાજ ઓળખી શકાયો નથી. ફરી પ્રયાસ કરો અથવા સંદેશ લખો.',
    connectionError: 'ScamSathi સાથે જોડાઈ શક્યું નથી. બેકએન્ડ ચાલુ છે કે નહીં તે તપાસો.',
    emptyError: 'કૃપા કરીને પહેલા સંદેશ લખો અથવા બોલો.'
  }
}

const categoryKeys = {
  'OTP request': 'otpCategory',
  'Urgent threat': 'urgentCategory',
  'Bank impersonation': 'bankCategory',
  'Suspicious payment': 'paymentCategory',
  'Suspicious link': 'linkCategory',
  'Remote access request': 'remoteCategory',
  'Personal information request': 'personalCategory'
}

const riskKeys = {
  Low: 'lowRisk',
  Medium: 'mediumRisk',
  High: 'highRisk',
  Critical: 'criticalRisk',
  Unclear: 'unclearRisk'
}

function App() {
  const [activeTab, setActiveTab] = useState('scanner')
  const [language, setLanguage] = useState('English')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [listening, setListening] = useState(false)
  const [practiceIndex, setPracticeIndex] = useState(0)
  const [practiceChoice, setPracticeChoice] = useState(null)
  const [practiceScore, setPracticeScore] = useState(0)
  const [answered, setAnswered] = useState(false)

  const t = translations[language]

  const riskLabel = (risk) => t[riskKeys[risk]] || risk

  const categoryLabel = (category) => {
    const key = categoryKeys[category]
    return key ? t[key] : category
  }

  async function analyzeMessage(text = message) {
    if (!text.trim()) {
      setError(t.emptyError)
      return
    }

    setMessage(text)
    setError('')
    setResult(null)
    setLoading(true)
    setActiveTab('scanner')

    try {
      const response = await fetch(`${API}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language })
      })

      if (!response.ok) {
        throw new Error('Analysis request failed')
      }

      const data = await response.json()
      setResult(data)
    } catch {
      setError(t.connectionError)
    } finally {
      setLoading(false)
    }
  }

  function startVoiceInput() {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setError(t.voiceUnavailable)
      return
    }

    const languageCodes = {
      English: 'en-IN',
      Hindi: 'hi-IN',
      Gujarati: 'gu-IN'
    }

    const recognition = new SpeechRecognition()
    recognition.lang = languageCodes[language]
    recognition.interimResults = false
    recognition.continuous = false

    recognition.onstart = () => {
      setListening(true)
      setError('')
    }

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setMessage(transcript)
      setListening(false)
      // The user can review and correct the transcript before analysis.
    }

    recognition.onerror = () => {
      setListening(false)
      setError(t.voiceError)
    }

    recognition.onend = () => setListening(false)

    try {
      recognition.start()
    } catch {
      setListening(false)
      setError(t.voiceError)
    }
  }

  function speakAdvice() {
    if (!result || !window.speechSynthesis) return

    const text = [
      riskLabel(result.risk_level),
      ...(result.safe_actions || [])
    ].join('. ')

    const languageCodes = {
      English: 'en-IN',
      Hindi: 'hi-IN',
      Gujarati: 'gu-IN'
    }

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = languageCodes[language]
    window.speechSynthesis.speak(utterance)
  }

  function clearScanner() {
    setMessage('')
    setResult(null)
    setError('')
  }

  function categoryForSample(sample) {
    return sample.category
  }

  function submitPracticeAnswer(choice) {
    if (answered) return

    setPracticeChoice(choice)
    setAnswered(true)

    if (choice === 1) {
      setPracticeScore(score => score + 1)
    }
  }

  function nextPractice() {
    setPracticeIndex(index => (index + 1) % samples.length)
    setPracticeChoice(null)
    setAnswered(false)
  }

  const currentSample = samples[practiceIndex]
  const riskClass = result?.risk_level?.toLowerCase() || 'low'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <div>
            <h2>Scam<span>Sathi</span></h2>
            <small>{t.digitalShield}</small>
          </div>
        </div>

        <div className="sidebar-label">{t.workspace}</div>

        <button
          className={`nav-item ${activeTab === 'scanner' ? 'active' : ''}`}
          onClick={() => setActiveTab('scanner')}
        >
          <span>⌕</span> {t.scanner}
        </button>

        <button
          className={`nav-item ${activeTab === 'talk' ? 'active' : ''}`}
          onClick={() => setActiveTab('talk')}
        >
          <span>◉</span> {t.talk}
        </button>

        <button
          className={`nav-item ${activeTab === 'practice' ? 'active' : ''}`}
          onClick={() => setActiveTab('practice')}
        >
          <span>▣</span> {t.practice}
        </button>

        <div className="sidebar-bottom">
          <div className="shield-card">
            <div className="shield-symbol">✦</div>
            <strong>{t.think}</strong>
            <p>{t.motto}</p>
          </div>

          <div className="profile">
            <div className="avatar">S</div>
            <div>
              <strong>ScamSathi</strong>
              <small>{t.subtitle}</small>
            </div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            {t.workspace} <span>/</span>{' '}
            {activeTab === 'scanner'
              ? t.scanner
              : activeTab === 'talk'
                ? t.talk
                : t.practice}
          </div>

          <div className="top-actions">
            <span className="status-label"><i /> {t.protection}</span>
            <select
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value)
                setError('')
              }}
              aria-label={t.selectLanguage}
            >
              <option value="English">English</option>
              <option value="Hindi">हिन्दी</option>
              <option value="Gujarati">ગુજરાતી</option>
            </select>
          </div>
        </header>

        <div className="content">
          <section className="hero-section">
            <div>
              <div className="eyebrow"><span>✦</span> {t.kicker}</div>
              <h1>{t.welcome}</h1>
              <p>{t.description}</p>
            </div>

            <div className="hero-art">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="hero-shield">✓</div>
              <span className="spark spark-one">✦</span>
              <span className="spark spark-two">✧</span>
            </div>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple">⌕</div>
              <div>
                <strong>{t.messageAnalysis}</strong>
                <span>{t.checkContent}</span>
              </div>
              <span className="stat-arrow">↗</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon green">◉</div>
              <div>
                <strong>{t.voiceAssistance}</strong>
                <span>{t.speakLanguage}</span>
              </div>
              <span className="stat-arrow">↗</span>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange">♢</div>
              <div>
                <strong>{t.fraudAwareness}</strong>
                <span>{t.learnScams}</span>
              </div>
              <span className="stat-arrow">↗</span>
            </div>
          </section>

          <div className="section-tabs">
            <button
              className={activeTab === 'scanner' ? 'selected' : ''}
              onClick={() => setActiveTab('scanner')}
            >
              {t.scanner}
            </button>
            <button
              className={activeTab === 'talk' ? 'selected' : ''}
              onClick={() => setActiveTab('talk')}
            >
              {t.talk}
            </button>
            <button
              className={activeTab === 'practice' ? 'selected' : ''}
              onClick={() => setActiveTab('practice')}
            >
              {t.practice}
            </button>
          </div>

          {activeTab === 'scanner' && (
            <section className="workspace-grid">
              <div className="panel scanner-panel">
                <div className="panel-heading">
                  <div>
                    <div className="panel-kicker">{t.patternCheck}</div>
                    <h2>{t.inputTitle}</h2>
                    <p>{t.inputDescription}</p>
                  </div>
                  <div className="panel-icon">⌕</div>
                </div>

                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.placeholder}
                />

                {error && <div className="error-message">{error}</div>}

                <div className="input-footer">
                  <span>{message.length} {t.characters}</span>
                  <button className="clear-button" onClick={clearScanner}>
                    {t.clear}
                  </button>
                </div>

                <div className="button-row">
                  <button
                    className="primary-button"
                    onClick={() => analyzeMessage()}
                    disabled={loading}
                  >
                    {loading ? t.analyzing : <>{t.analyze} <span>→</span></>}
                  </button>

                  <button
                    className={`voice-button ${listening ? 'listening' : ''}`}
                    onClick={startVoiceInput}
                    disabled={listening}
                  >
                    <span>🎙</span> {listening ? t.listeningNow : t.voice}
                  </button>
                </div>

                <div className="privacy-note"><span>♢</span> {t.privacy}</div>
              </div>

              <div className="panel result-panel">
                {!result && !loading && (
                  <div className="empty-result">
                    <div className="empty-illustration">
                      <span>⌕</span><i>✦</i>
                    </div>
                    <h3>{t.empty}</h3>
                    <p>{t.emptyDescription}</p>
                    <div className="empty-tip">✦ &nbsp; {t.emptyTip}</div>
                  </div>
                )}

                {loading && (
                  <div className="loading-state">
                    <div className="loader" />
                    <h3>{t.checking}</h3>
                    <p>{t.reviewing}</p>
                  </div>
                )}

                {result && (
                  <div className="result-content">
                    <div className="result-topline">
                      <span className="panel-kicker">{t.risk}</span>
                      <span className="result-check">✓ {t.complete}</span>
                    </div>

                    <div className={`risk-banner ${riskClass}`}>
                      <div>
                        <small>{t.detectedLevel}</small>
                        <h2>{riskLabel(result.risk_level)}</h2>
                        <p>
                          {result.risk_level === 'Low'
                            ? t.lowDescription
                            : result.risk_level === 'Unclear'
                              ? t.unclearMessage
                              : t.suspiciousDescription}
                        </p>
                      </div>

                      <div className="risk-score">
                        <strong>{result.risk_score}</strong>
                        <span>/100</span>
                      </div>
                    </div>

                    {result.needs_clarification && (
                      <div className="finding">
                        <span className="finding-mark">?</span>
                        <div>
                          <strong>{t.clarification}</strong>
                          <p>{result.follow_up_question || t.unclearMessage}</p>
                        </div>
                      </div>
                    )}

                    <div className="findings-section">
                      <h3>{t.findings} <span>{result.findings.length}</span></h3>

                      {result.findings.length === 0 ? (
                        <p className="no-findings">{t.noFindings}</p>
                      ) : (
                        result.findings.map((item, index) => (
                          <div className="finding" key={index}>
                            <span className="finding-mark">!</span>
                            <div>
                              <strong>{categoryLabel(item.category)}</strong>
                              <small>{t.evidence} {item.evidence.join(', ')}</small>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="actions-section">
                      <h3>{t.actions}</h3>
                      {(result.safe_actions || []).map((action, index) => (
                        <p key={index}>
                          {language === 'English'
                            ? action
                            : [t.action1, t.action2, t.action3][index] || action}
                        </p>
                      ))}
                    </div>

                    <button className="speak-button" onClick={speakAdvice}>
                      ◖ {t.listen}
                    </button>

                    <p className="disclaimer">
                      {result.disclaimer || t.disclaimer}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {activeTab === 'talk' && (
            <section className="panel talk-panel">
              <div className="talk-orb">◉</div>
              <div className="panel-kicker">{t.voiceKicker}</div>
              <h2>{t.tellMe}</h2>
              <p>{t.voiceDescription}</p>

              <div className="talk-language">
                {t.speakingIn} <strong>{language}</strong>
              </div>

              <button
                className={`talk-button ${listening ? 'listening' : ''}`}
                onClick={startVoiceInput}
                disabled={listening}
              >
                🎙 {listening ? t.listeningNow : t.tapSpeak}
              </button>

              <div className="talk-or-type">{t.orType}</div>

              <p>{t.transcript}</p>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.talkPlaceholder}
              />

              <button
                className="primary-button"
                onClick={() => analyzeMessage()}
                disabled={loading}
              >
                {loading ? t.analyzing : t.checkSituation}
              </button>

              {error && <div className="error-message">{error}</div>}

              {result && (
                <div className={`talk-result ${riskClass}`}>
                  <strong>{riskLabel(result.risk_level)}</strong>
                  <p>
                    {result.findings.map(f => categoryLabel(f.category)).join(' · ') || t.noFindings}
                  </p>

                  {result.needs_clarification && (
                    <p>{result.follow_up_question || t.unclearMessage}</p>
                  )}

                  <button className="speak-button" onClick={speakAdvice}>
                    ◖ {t.listen}
                  </button>
                </div>
              )}
            </section>
          )}

          {activeTab === 'practice' && (
            <section className="practice-section">
              <div className="practice-intro">
                <div className="panel-kicker">{t.learnExample}</div>
                <h2>{t.spotScam}</h2>
                <p>{t.practiceDescription}</p>
                <p>{t.score}: {practiceScore}</p>
              </div>

              <div className="scenario-grid">
                <article className="scenario-card">
                  <div className={`scenario-icon scenario-${practiceIndex}`}>
                    {['◈', '↗', '◉'][practiceIndex]}
                  </div>

                  <span className="scenario-number">
                    {t.scenario} 0{practiceIndex + 1}
                  </span>

                  <h3>{currentSample.title}</h3>
                  <p>{categoryForSample(currentSample)}</p>

                  <div className="scenario-preview">
                    {currentSample.text}
                  </div>

                  <h3>{t.practiceQuestion}</h3>

                  <div className="practice-options">
                    {[t.optionA, t.optionB, t.optionC].map((option, index) => (
                      <button
                        key={index}
                        className={practiceChoice === index ? 'selected' : ''}
                        onClick={() => submitPracticeAnswer(index)}
                        disabled={answered}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {answered && (
                    <div className="practice-feedback">
                      <strong>
                        {practiceChoice === 1 ? t.correctAnswer : t.incorrect}
                      </strong>
                      <p>
                        {practiceChoice === 1 ? t.correct : t.incorrect}
                      </p>
                    </div>
                  )}

                  <button onClick={nextPractice}>
                    {t.nextScenario} →
                  </button>
                </article>
              </div>
            </section>
          )}

          <section className="safety-banner">
            <div className="safety-icon">✦</div>
            <div>
              <strong>{t.safe}</strong>
              <p>{t.safeDescription}</p>
            </div>
            <span className="safety-tag">{t.safetyTag}</span>
          </section>

          <footer>
            ScamSathi © 2026 <span>{t.footer}</span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App

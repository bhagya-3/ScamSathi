import { useState } from 'react'
import './App.css'

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8001'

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

function App() {
  const [activeTab, setActiveTab] = useState('scanner')
  const [language, setLanguage] = useState('English')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [listening, setListening] = useState(false)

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
      practiceDescription: 'Learn to recognize common fraud techniques through safe examples.',
      empty: 'Your analysis will appear here',
      emptyDescription: 'Submit a suspicious message to see its risk assessment and safety recommendations.',
      criticalRisk: 'Critical risk',
      lowRisk: 'Low risk',
      mediumRisk: 'Medium risk',
      highRisk: 'High risk',
      lowDescription: 'Few known warning patterns detected.',
      suspiciousDescription: 'This message contains suspicious patterns. Be careful.',
      evidence: 'Evidence:',
      noFindings: 'No matching warning patterns were found. This does not guarantee the message is safe.',
      otpCategory: 'OTP request',
      urgentCategory: 'Urgent threat',
      bankCategory: 'Bank impersonation',
      paymentCategory: 'Suspicious payment request',
      linkCategory: 'Suspicious link',
      remoteCategory: 'Remote access request',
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
      disclaimer: 'Preliminary warning based on message patterns, not proof of fraud.',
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
      analyzeExample: 'Analyze this example',
      safetyTag: 'STAY ALERT',
      footer: 'Pause. Verify. Stay safe.',
      think: 'Think before you click.',
      motto: 'Pause. Verify. Stay safe.',
      selectLanguage: 'Select language',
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
      practiceDescription: 'सुरक्षित उदाहरणों से आम धोखाधड़ी के तरीकों को पहचानना सीखें।',
      empty: 'आपका विश्लेषण यहाँ दिखाई देगा',
      emptyDescription: 'जोखिम और सुरक्षा सुझाव देखने के लिए कोई संदिग्ध संदेश भेजें।',
      criticalRisk: 'अत्यधिक गंभीर जोखिम',
      lowRisk: 'कम जोखिम',
      mediumRisk: 'मध्यम जोखिम',
      highRisk: 'उच्च जोखिम',
      lowDescription: 'खतरे के कोई ज्ञात संकेत नहीं मिले हैं।',
      suspiciousDescription: 'इस संदेश में संदिग्ध संकेत हैं। सावधान रहें।',
      evidence: 'सबूत:',
      noFindings: 'खतरे के कोई मिलते-जुलते संकेत नहीं मिले। इसका मतलब यह नहीं है कि संदेश पूरी तरह सुरक्षित है।',
      otpCategory: 'OTP माँगना',
      urgentCategory: 'जल्दबाज़ी या धमकी',
      bankCategory: 'बैंक अधिकारी बनकर धोखा',
      paymentCategory: 'संदिग्ध भुगतान की माँग',
      linkCategory: 'संदिग्ध लिंक',
      remoteCategory: 'दूर से डिवाइस चलाने की माँग',
      action1: 'अपना OTP, UPI PIN, पासवर्ड या बैंक की जानकारी किसी के साथ साझा न करें।',
      action2: 'संदिग्ध लिंक पर क्लिक न करें और अनजान कॉल करने वालों के कहने पर ऐप इंस्टॉल न करें।',
      action3: 'अपने बैंक से केवल उसके आधिकारिक ऐप या सत्यापित फ़ोन नंबर के माध्यम से संपर्क करें।',
      workspace: 'कार्यस्थल',
      protection: 'सुरक्षा सक्रिय है',
      kicker: 'आपका डिजिटल सुरक्षा साथी',
      messageAnalysis: 'संदेश विश्लेषण',
      checkContent: 'संदिग्ध संदेश की जाँच करें',
      voiceAssistance: 'आवाज़ से सहायता',
      speakLanguage: 'अपनी भाषा में बोलें',
      fraudAwareness: 'धोखाधड़ी के प्रति जागरूकता',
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
      disclaimer: 'संदेश के पैटर्न पर आधारित शुरुआती चेतावनी, धोखाधड़ी का प्रमाण नहीं।',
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
      analyzeExample: 'इस उदाहरण की जाँच करें',
      safetyTag: 'सतर्क रहें',
      footer: 'रुकें। जाँचें। सुरक्षित रहें।',
      think: 'क्लिक करने से पहले सोचें।',
      motto: 'रुकें। जाँचें। सुरक्षित रहें।',
      selectLanguage: 'भाषा चुनें',
    }
  }

  const t = translations[language]

  const riskLabel = (risk) => {
    const labels = {
      Low: t.lowRisk,
      Medium: t.mediumRisk,
      High: t.highRisk,
      Critical: t.criticalRisk,
    }
    return labels[risk] || risk
  }

  const categoryLabel = (category) => {
    const labels = {
      'OTP request': t.otpCategory,
      'Urgent threat': t.urgentCategory,
      'Bank impersonation': t.bankCategory,
      'Suspicious payment request': t.paymentCategory,
      'Suspicious link': t.linkCategory,
      'Remote access request': t.remoteCategory,
      'Phishing message': language === 'Hindi' ? 'फ़िशिंग संदेश' : 'Phishing message',
      'Remote access': language === 'Hindi' ? 'रिमोट एक्सेस' : 'Remote access',
    }
    return labels[category] || category
  }

  const sampleTitle = (title) => {
    if (language !== 'Hindi') return title
    const labels = {
      'Bank OTP scam': 'बैंक OTP धोखाधड़ी',
      'Fake KYC update': 'नकली KYC अपडेट',
      'Remote access scam': 'रिमोट एक्सेस धोखाधड़ी',
    }
    return labels[title] || title
  }

  async function analyzeMessage(text = message) {
    if (!text.trim()) {
      setError('Please enter or speak a message first.')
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

      if (!response.ok) throw new Error('Analysis request failed.')
      const data = await response.json()
      setResult(data)
    } catch {
      setError('Could not connect to ScamSathi. Make sure the backend is running on port 8001.')
    } finally {
      setLoading(false)
    }
  }

  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setError('Voice recognition is not supported in this browser. Please use Chrome or type your message.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = language === 'Hindi' ? 'hi-IN' : 'en-IN'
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
      analyzeMessage(transcript)
    }

    recognition.onerror = () => {
      setListening(false)
      setError('Could not recognize speech. Please try again or type your message.')
    }

    recognition.onend = () => setListening(false)
    recognition.start()
  }

  function speakAdvice() {
    if (!result || !window.speechSynthesis) return

    const text = language === 'Hindi'
      ? 'सावधान रहें। अपना ओटीपी या यूपीआई पिन किसी के साथ साझा न करें। बैंक से केवल आधिकारिक माध्यम से संपर्क करें।'
      : `ScamSathi detected ${result.risk_level} risk. Never share your OTP or UPI PIN. Contact your bank through its official app or verified phone number.`

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = language === 'Hindi' ? 'hi-IN' : 'en-IN'
    window.speechSynthesis.speak(utterance)
  }

  function clearScanner() {
    setMessage('')
    setResult(null)
    setError('')
  }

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

        <button className={`nav-item ${activeTab === 'scanner' ? 'active' : ''}`} onClick={() => setActiveTab('scanner')}>
          <span>⌕</span> {t.scanner}
        </button>
        <button className={`nav-item ${activeTab === 'talk' ? 'active' : ''}`} onClick={() => setActiveTab('talk')}>
          <span>◉</span> {t.talk}
        </button>
        <button className={`nav-item ${activeTab === 'practice' ? 'active' : ''}`} onClick={() => setActiveTab('practice')}>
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
            <div><strong>ScamSathi</strong><small>{t.subtitle}</small></div>
            <span className="online-dot" />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">{t.workspace} <span>/</span> {activeTab === 'scanner' ? t.scanner : activeTab === 'talk' ? t.talk : t.practice}</div>
          <div className="top-actions">
            <span className="status-label"><i /> {t.protection}</span>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label={t.selectLanguage}>
              <option>English</option>
              <option>Hindi</option>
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
              <div><strong>{t.messageAnalysis}</strong><span>{t.checkContent}</span></div>
              <span className="stat-arrow">↗</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon green">◉</div>
              <div><strong>{t.voiceAssistance}</strong><span>{t.speakLanguage}</span></div>
              <span className="stat-arrow">↗</span>
            </div>
            <div className="stat-card">
              <div className="stat-icon orange">♢</div>
              <div><strong>{t.fraudAwareness}</strong><span>{t.learnScams}</span></div>
              <span className="stat-arrow">↗</span>
            </div>
          </section>

          <div className="section-tabs">
            <button className={activeTab === 'scanner' ? 'selected' : ''} onClick={() => setActiveTab('scanner')}>{t.scanner}</button>
            <button className={activeTab === 'talk' ? 'selected' : ''} onClick={() => setActiveTab('talk')}>{t.talk}</button>
            <button className={activeTab === 'practice' ? 'selected' : ''} onClick={() => setActiveTab('practice')}>{t.practice}</button>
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
                  <button className="clear-button" onClick={clearScanner}>{t.clear}</button>
                </div>

                <div className="button-row">
                  <button className="primary-button" onClick={() => analyzeMessage()} disabled={loading}>
                    {loading ? t.analyzing : <>{t.analyze} <span>→</span></>}
                  </button>
                  <button className={`voice-button ${listening ? 'listening' : ''}`} onClick={startVoiceInput}>
                    <span>🎙</span> {listening ? t.listeningNow : t.voice}
                  </button>
                </div>

                <div className="privacy-note"><span>♢</span> {t.privacy}</div>
              </div>

              <div className="panel result-panel">
                {!result && !loading && (
                  <div className="empty-result">
                    <div className="empty-illustration"><span>⌕</span><i>✦</i></div>
                    <h3>{t.empty}</h3>
                    <p>{t.emptyDescription}</p>
                    <div className="empty-tip">✦ &nbsp; {t.emptyTip}</div>
                  </div>
                )}

                {loading && <div className="loading-state"><div className="loader" /><h3>{t.checking}</h3><p>{t.reviewing}</p></div>}

                {result && (
                  <div className="result-content">
                    <div className="result-topline"><span className="panel-kicker">{t.risk}</span><span className="result-check">✓ {t.complete}</span></div>
                    <div className={`risk-banner ${riskClass}`}>
                      <div>
                        <small>{t.detectedLevel}</small>
                        <h2>{riskLabel(result.risk_level)}</h2>
                        <p>{result.risk_level === 'Low' ? t.lowDescription : t.suspiciousDescription}</p>
                      </div>
                      <div className="risk-score"><strong>{result.risk_score}</strong><span>/100</span></div>
                    </div>

                    <div className="findings-section">
                      <h3>{t.findings} <span>{result.findings.length}</span></h3>
                      {result.findings.length === 0
                        ? <p className="no-findings">{t.noFindings}</p>
                        : result.findings.map((item, index) => (
                          <div className="finding" key={index}>
                            <span className="finding-mark">!</span>
                            <div><strong>{categoryLabel(item.category)}</strong><small>{t.evidence} {item.evidence.join(', ')}</small></div>
                          </div>
                        ))
                      }
                    </div>

                    <div className="actions-section">
                      <h3>{t.actions}</h3>
                      {result.safe_actions.map((action, index) => (
                        <p key={index}>
                          {language === 'Hindi'
                            ? [t.action1, t.action2, t.action3][index] || action
                            : action}
                        </p>
                      ))}
                    </div>
                    <button className="speak-button" onClick={speakAdvice}>◖ {t.listen}</button>
                    <p className="disclaimer">{t.disclaimer}</p>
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
              <div className="talk-language">{t.speakingIn} <strong>{language}</strong></div>
              <button className={`talk-button ${listening ? 'listening' : ''}`} onClick={startVoiceInput}>
                🎙 {listening ? t.listeningNow : t.tapSpeak}
              </button>
              <div className="talk-or-type">{t.orType}</div>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.talkPlaceholder} />
              <button className="primary-button" onClick={() => analyzeMessage()} disabled={loading}>{loading ? t.analyzing : t.checkSituation}</button>
              {error && <div className="error-message">{error}</div>}
              {result && <div className={`talk-result ${riskClass}`}>
                <strong>
                  {language === 'Hindi'
                    ? `${riskLabel(result.risk_level)} पाया गया`
                    : `${riskLabel(result.risk_level)} risk detected`}
                </strong>
                <p>
                  {result.findings.map(f => categoryLabel(f.category)).join(' · ') || t.noFindings}
                </p>
                <button className="speak-button" onClick={speakAdvice}>◖ {t.listen}</button>
              </div>}
            </section>
          )}

          {activeTab === 'practice' && (
            <section className="practice-section">
              <div className="practice-intro">
                <div className="panel-kicker">{t.learnExample}</div>
                <h2>{t.spotScam}</h2>
                <p>{t.practiceDescription}</p>
              </div>
              <div className="scenario-grid">
                {samples.map((sample, index) => (
                  <article className="scenario-card" key={sample.title}>
                    <div className={`scenario-icon scenario-${index}`}>{['◈', '↗', '◉'][index]}</div>
                    <span className="scenario-number">{t.scenario} 0{index + 1}</span>
                    <h3>{sampleTitle(sample.title)}</h3>
                    <p>{categoryLabel(sample.category)}</p>
                    <div className="scenario-preview">{sample.text}</div>
                    <button onClick={() => analyzeMessage(sample.text)}>{t.analyzeExample} →</button>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section className="safety-banner">
            <div className="safety-icon">✦</div>
            <div><strong>{t.safe}</strong><p>{t.safeDescription}</p></div>
            <span className="safety-tag">{t.safetyTag}</span>
          </section>

          <footer>ScamSathi © 2026 <span>{t.footer}</span></footer>
        </div>
      </main>
    </div>
  )
}

export default App


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="ScamSathi API",
    description="Multilingual fraud awareness assistant",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    text: str = Field(max_length=10000)
    language: str = "English"


# Patterns include English, Hindi, Gujarati and common
# transliterated phrases. Detection is rule-based, not an AI model.
RULES = {
    "OTP request": [
        "otp", "one time password", "verification code",
        "share your code", "send otp", "ओटीपी",
        "ओटीपी बताएं", "ओटीपी साझा", "कोड बताएं",
        "ઓટીપી", "ઓટીપી આપો", "ઓટીપી જણાવો",
        "otp batao", "otp bataye", "otp share karo",
        "otp aapo", "otp aapo ne"
    ],
    "Urgent threat": [
        "account blocked", "account suspended",
        "immediately", "urgent", "within 24 hours",
        "account बंद", "खाता बंद", "तुरंत",
        "अभी नहीं तो", "खाता निलंबित",
        "ખાતું બંધ", "એકાઉન્ટ બ્લોક", "તાત્કાલિક",
        "turant", "abhi karo", "jaldi karo",
        "khatu bandh", "account bandh"
    ],
    "Bank impersonation": [
        "bank officer", "bank manager", "rbi",
        "customer care", "bank representative",
        "kyc", "बैंक अधिकारी", "बैंक कर्मचारी",
        "बैंक मैनेजर", "केवाईसी", "ग्राहक सेवा",
        "બેંક અધિકારી", "બેંક કર્મચારી",
        "ગ્રાહક સેવા", "કેવાયસી",
        "bank se bol raha", "bank se bol rahi",
        "bank mathi bolu chu", "customer care"
    ],
    "Suspicious payment": [
        "send money", "transfer money", "upi pin",
        "collect request", "pay now", "payment",
        "पैसे भेजें", "पैसे ट्रांसफर", "यूपीआई पिन",
        "भुगतान करें", "पैसे भेजो",
        "પૈસા મોકલો", "પૈસા ટ્રાન્સફર",
        "યુપીઆઈ પિન", "પેમેન્ટ કરો",
        "paisa bhejo", "paise bhejo",
        "paisa moklo", "upi pin batao"
    ],
    "Suspicious link": [
        "http://", "https://", "bit.ly", "tinyurl",
        "click here", "verify now", "open this link",
        "लिंक पर क्लिक", "यहां क्लिक करें",
        "लिंक खोलें", "લિંક પર ક્લિક",
        "અહીં ક્લિક કરો", "લિંક ખોલો",
        "link kholo", "link par click karo"
    ],
    "Remote access request": [
        "anydesk", "teamviewer", "screen sharing",
        "remote access", "install this app",
        "ऐप इंस्टॉल", "स्क्रीन शेयर",
        "रिमोट एक्सेस", "एनीडेस्क",
        "એનીડેસ્ક", "સ્ક્રીન શેરિંગ",
        "રિમોટ એક્સેસ", "એપ ઇન્સ્ટોલ",
        "app install karo", "screen share karo"
    ],
    "Personal information request": [
        "share your password", "bank details",
        "card number", "cvv", "atm pin",
        "पासवर्ड बताएं", "कार्ड नंबर",
        "एटीएम पिन", "बैंक की जानकारी",
        "પાસવર્ડ આપો", "કાર્ડ નંબર",
        "એટીએમ પિન", "બેંક વિગતો",
        "password batao", "card details"
    ]
}


SAFE_ACTIONS = {
    "English": [
        "Never share your OTP, UPI PIN, password or banking credentials.",
        "Do not click suspicious links or install apps requested by unknown callers.",
        "Contact your bank using its official app or verified phone number."
    ],
    "Hindi": [
        "अपना OTP, UPI PIN, पासवर्ड या बैंकिंग जानकारी किसी के साथ साझा न करें।",
        "संदिग्ध लिंक पर क्लिक न करें और अनजान व्यक्ति के कहने पर ऐप इंस्टॉल न करें।",
        "अपने बैंक से केवल आधिकारिक ऐप या सत्यापित फोन नंबर के माध्यम से संपर्क करें।"
    ],
    "Gujarati": [
        "તમારો OTP, UPI PIN, પાસવર્ડ અથવા બેંકિંગ વિગતો કોઈની સાથે શેર કરશો નહીં.",
        "શંકાસ્પદ લિંક પર ક્લિક કરશો નહીં અને અજાણ્યા વ્યક્તિના કહેવાથી એપ ઇન્સ્ટોલ કરશો નહીં.",
        "તમારી બેંકનો સંપર્ક ફક્ત તેની સત્તાવાર એપ અથવા ચકાસેલા ફોન નંબર દ્વારા કરો."
    ]
}


FOLLOW_UPS = {
    "English": "What exactly did the caller or message ask you to do? Did they request an OTP, money, a link click or an app installation?",
    "Hindi": "कॉलर या संदेश ने आपसे क्या करने को कहा? क्या उन्होंने OTP, पैसे, लिंक पर क्लिक या ऐप इंस्टॉल करने को कहा?",
    "Gujarati": "કોલર અથવા સંદેશે તમને શું કરવાનું કહ્યું? શું તેમણે OTP, પૈસા, લિંક પર ક્લિક અથવા એપ ઇન્સ્ટોલ કરવાનું કહ્યું?"
}


@app.get("/")
def home():
    return {
        "message": "Welcome to ScamSathi API",
        "status": "running",
        "version": "2.0.0"
    }


@app.get("/api/health")
def health():
    return {"status": "healthy"}


@app.post("/api/analyze")
def analyze(request: AnalyzeRequest):
    original_text = request.text.strip()
    text = original_text.lower()

    language = request.language.capitalize()
    if language not in SAFE_ACTIONS:
        language = "English"

    advice = SAFE_ACTIONS[language]

    # Never treat an empty or extremely short message as safe.
    if len(original_text) < 12:
        return {
            "risk_level": "Unclear",
            "risk_score": 0,
            "findings": [],
            "safe_actions": advice,
            "needs_clarification": True,
            "follow_up_question": FOLLOW_UPS[language],
            "disclaimer": "Insufficient information. No safety conclusion can be made."
        }

    findings = []

    # Check every language pattern regardless of selected UI language.
    for category, keywords in RULES.items():
        matched = [
            keyword for keyword in keywords
            if keyword.lower() in text
        ]

        if matched:
            findings.append({
                "category": category,
                "evidence": matched
            })

    weights = {
        "OTP request": 35,
        "Urgent threat": 20,
        "Bank impersonation": 20,
        "Suspicious payment": 25,
        "Suspicious link": 25,
        "Remote access request": 35,
        "Personal information request": 35
    }

    score = min(
        100,
        sum(weights[item["category"]] for item in findings)
    )

    if score >= 60:
        risk = "Critical"
    elif score >= 35:
        risk = "High"
    elif score >= 20:
        risk = "Medium"
    else:
        risk = "Low"

    # A low score means no known patterns were found.
    # It does NOT mean that the message is guaranteed safe.
    needs_clarification = (
        len(findings) == 0 and len(original_text.split()) < 8
    )

    return {
        "risk_level": risk,
        "risk_score": score,
        "findings": findings,
        "safe_actions": advice,
        "needs_clarification": needs_clarification,
        "follow_up_question": (
            FOLLOW_UPS[language] if needs_clarification else None
        ),
        "disclaimer": (
            "This is a preliminary rule-based warning using multilingual "
            "message patterns. It is not proof of fraud, and a Low result "
            "does not guarantee safety."
        )
    }

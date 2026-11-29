from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="ScamSathi API",
    description="Multilingual fraud awareness assistant",
    version="1.0.0"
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
    text: str
    language: str = "English"

@app.get("/")
def home():
    return {"message": "Welcome to ScamSathi API", "status": "running"}

@app.get("/api/health")
def health():
    return {"status": "healthy"}

@app.post("/api/analyze")
def analyze(request: AnalyzeRequest):
    text = request.text.lower()

    rules = {
        "OTP request": ["otp", "one time password", "verification code"],
        "Urgent threat": ["account blocked", "account suspended", "immediately", "urgent", "within 24 hours"],
        "Bank impersonation": ["bank officer", "bank manager", "rbi", "customer care", "kyc"],
        "Suspicious payment": ["send money", "transfer money", "upi pin", "collect request"],
        "Suspicious link": ["http://", "bit.ly", "tinyurl", "click here", "verify now"],
        "Remote access request": ["anydesk", "teamviewer", "screen sharing", "remote access"]
    }

    findings = []

    for category, keywords in rules.items():
        matched = [word for word in keywords if word in text]
        if matched:
            findings.append({
                "category": category,
                "evidence": matched
            })

    score = min(100, sum(
        35 if item["category"] in ["OTP request", "Remote access request"] else 20
        for item in findings
    ))

    if score >= 60:
        risk = "Critical"
    elif score >= 35:
        risk = "High"
    elif score >= 20:
        risk = "Medium"
    else:
        risk = "Low"

    advice = [
        "Never share your OTP, UPI PIN, password or banking credentials.",
        "Do not click suspicious links or install apps requested by unknown callers.",
        "Contact your bank using its official app or verified phone number."
    ]

    return {
        "risk_level": risk,
        "risk_score": score,
        "findings": findings,
        "safe_actions": advice,
        "disclaimer": "This is a preliminary warning based on message patterns, not proof of fraud."
    }

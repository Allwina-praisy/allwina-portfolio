from datetime import datetime, timezone
from typing import List, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

app = FastAPI(
    title="Allwina Praisy S. Portfolio API",
    description="Backend API serving portfolio data and contact inquiries for Allwina Praisy S.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ContactInquiry(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    subject: str = Field(..., min_length=2, max_length=160)
    message: str = Field(..., min_length=5, max_length=2000)


class StoredInquiry(ContactInquiry):
    id: int
    submitted_at: str


INQUIRIES_DB: List[StoredInquiry] = []


PORTFOLIO_DATA = {
    "brand_left": "ALLWINA PRAISY S.",
    "brand_right": "DIGITAL & UI/UX PORTFOLIO",
    "hero": {
        "title": "Portfolio",
        "headline": "I CRAFT DIGITAL CAMPAIGNS, INTERFACES & WEB EXPERIENCES",
        "summary": (
            "MCA student with part-time Digital Marketing Executive experience at Rohini Housing "
            "and a BCA background. Skilled in social media management (Instagram, Facebook, YouTube), "
            "content calendar planning, Canva, Python basics, front-end development, and UI/UX design."
        ),
        "signature": "Allwina Praisy",
        "role_subtitle": "MCA STUDENT · DIGITAL MARKETING · UI/UX & FRONT-END",
        "location": "TRICHY, TAMIL NADU",
        "availability": "AVAILABLE FOR OPPORTUNITIES",
        "email": "prailsyallwina@gmail.com",
        "phone": "9952251498",
        "stats": [
            {"value": "JUN '25–NOV '26", "label": "ROHINI HOUSING (PART-TIME)"},
            {"value": "6", "label": "CERTIFICATIONS & SIMULATIONS"},
            {"value": "MCA & BCA", "label": "COMPUTER APPLICATIONS"},
        ],
    },
    "selected_work": [
        {
            "id": "rohini-housing",
            "title": "ROHINI HOUSING CAMPAIGNS",
            "category": "SOCIAL MEDIA & CONTENT CALENDAR",
            "badge": "ROHINI HOUSING",
            "gradient": "linear-gradient(135deg, #2b265c 0%, #6d5dfc 55%, #e9d5ff 100%)",
            "summary": "Managed Instagram, Facebook, and YouTube content, planned Google Sheets calendars, designed Canva creatives, and prepared reports & MoM.",
        },
        {
            "id": "furry-friend",
            "title": "FURRY FRIEND",
            "category": "PET CARE PROJECT & UI/UX",
            "badge": "FURRY FRIEND",
            "gradient": "linear-gradient(135deg, #f3e8ff 0%, #e86f56 60%, #1e1b4b 100%)",
            "summary": "Pet care project combining user-friendly interface thinking, clear information hierarchy, and practical front-end presentation.",
        },
        {
            "id": "career-canvas",
            "title": "UI/UX & CAREER CANVAS",
            "category": "INTERNSHIP STUDIO & CERTIFICATIONS",
            "badge": "CAREER CANVAS",
            "gradient": "linear-gradient(135deg, #1e1b4b 0%, #4c3f91 55%, #f5d0fe 100%)",
            "summary": "UI/UX work from Internship Studio alongside Python workshop practice and structured certification showcases.",
        },
    ],
    "what_i_do": [
        {
            "title": "SOCIAL MEDIA & CONTENT",
            "description": "Instagram, Facebook, YouTube & Google Sheets Calendars",
        },
        {
            "title": "UI/UX & WIREFRAMES",
            "description": "User-Focused Layouts, Flows & Internship Studio Work",
        },
        {
            "title": "FRONT-END & PYTHON BASICS",
            "description": "Responsive Interfaces, Core Python & Workshop Practice",
        },
        {
            "title": "CANVA & VISUAL ASSETS",
            "description": "Social Posts, Digital Creatives & Branding Concepts",
        },
        {
            "title": "REPORTS & MoM DOCS",
            "description": "Team Reports, Minutes of Meeting & Galla Box Tools",
        },
    ],
    "manifesto": {
        "monogram": "A",
        "quote": "Design with clarity.\nMarket with purpose.",
        "body": (
            "Combining computer applications foundations, UI/UX sensibility, and hands-on digital "
            "marketing to create organized campaigns, clear documentation, and engaging digital touchpoints."
        ),
        "badge_text": "ALLWINA PRAISY · DIGITAL & UI/UX · TRICHY ·",
    },
    "process": [
        {
            "step": "01",
            "title": "DISCOVER",
            "description": "Understanding goals, audience needs, and project requirements.",
        },
        {
            "step": "02",
            "title": "PLAN & DESIGN",
            "description": "Structuring content calendars, UI/UX layouts, and Canva visuals.",
        },
        {
            "step": "03",
            "title": "BUILD & EXECUTE",
            "description": "Publishing across channels, coding front-end views, and tracking tasks.",
        },
        {
            "step": "04",
            "title": "DOCUMENT & REFINE",
            "description": "Preparing reports, Minutes of Meeting, and iterative improvements.",
        },
    ],
    "highlights": [
        {
            "quote": (
                "Part-Time Digital Marketing Executive at Rohini Housing (June 2025 – November 2026): "
                "managed Instagram, Facebook, and YouTube, maintained Google Sheets content calendars, "
                "designed posts in Canva, and compiled team reports and Minutes of Meeting."
            ),
            "author": "ROHINI HOUSING",
            "role": "Digital Marketing Executive (Part-Time)",
        },
        {
            "quote": (
                "Certifications & Simulations: Generative AI Tools, Core Python, COA (Computer Organization "
                "and Architecture), Deloitte Data Analytics (Forage), Forage Branding & Design, and British "
                "Airways Data Science Job Simulation (Forage)."
            ),
            "author": "CERTIFICATIONS",
            "role": "Technical, Analytics & Design Credentials",
        },
        {
            "quote": (
                "Education & Strengths: Pursuing MCA after BCA (2022–2025, 72.27%), 12th (68%), and "
                "10th (62.8%). Brings communication, problem-solving, analytical skills, leadership, "
                "time management, and planning."
            ),
            "author": "EDUCATION & SKILLS",
            "role": "MCA & BCA · Trichy, Tamil Nadu",
        },
    ],
    "links": {
        "linkedin": "https://www.linkedin.com/in/allwina-praisy-a6a836319",
        "certification_portfolio": "https://allwina-career-canvas.lovable.app",
        "projects": ["Internship Studio: UI/UX", "Python workshop", "Furry Friend: Pet Care Project"],
    },
}


@app.get("/api/health")
def health_check():
    return {"status": "ok", "timestamp": datetime.now(timezone.utc).isoformat()}


@app.get("/api/portfolio")
def get_portfolio():
    return PORTFOLIO_DATA


@app.post("/api/contact", status_code=201)
def create_contact_inquiry(payload: ContactInquiry):
    record = StoredInquiry(
        id=len(INQUIRIES_DB) + 1,
        submitted_at=datetime.now(timezone.utc).isoformat(),
        **payload.model_dump(),
    )
    INQUIRIES_DB.append(record)
    return {
        "message": "Thank you! Your message has been received.",
        "inquiry": record,
    }


@app.get("/api/contact")
def list_contact_inquiries():
    return {"count": len(INQUIRIES_DB), "inquiries": INQUIRIES_DB}
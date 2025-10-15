from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Dict, Any
import uuid
from datetime import datetime
import json
import httpx


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]


# INDI Assessment Models
class CelebrityMatch(BaseModel):
    name: str
    category: str
    description: str
    matchReason: str
    confidence: str

class CelebrityMatchRequest(BaseModel):
    primary_archetype: str
    secondary_archetype: str
    user_profile: Dict[str, Any]


@api_router.post("/generate-matches", response_model=List[CelebrityMatch])
async def generate_celebrity_matches(request: CelebrityMatchRequest):
    """Generate AI-powered celebrity/brand matches using Emergent LLM Key"""
    
    try:
        # Get Emergent LLM Key from environment
        emergent_llm_key = os.getenv('EMERGENT_LLM_KEY', 'sk-emergent-999Ee63Cb110e78776')
        
        # Prepare prompt for OpenAI
        prompt = f"""You are an expert in Carl Jung's 12 archetypes and brand psychology. Generate 5 personalized celebrity/brand matches for a creative person with these traits:

Primary Archetype: {request.primary_archetype.replace('_', ' ').title()}
Secondary Archetype: {request.secondary_archetype.replace('_', ' ').title()}
Creative Type: {request.user_profile.get('creativeType', 'creator')}
Genres: {', '.join(request.user_profile.get('genres', []))}
Goals: {', '.join(request.user_profile.get('goals', []))}

For each match, provide:
1. Name (celebrity, artist, or brand)
2. Category (must be one of: artist, celebrity, brand)
3. Brief description (one sentence)
4. Why they match this archetype combination (specific to the user's archetypes)
5. Confidence level (must be one of: high, medium, low)

Return ONLY a valid JSON array with exactly 5 matches in this exact format:
[
  {{
    "name": "Example Name",
    "category": "artist",
    "description": "Brief description",
    "matchReason": "Why they match these archetypes",
    "confidence": "high"
  }}
]

Do not include any text before or after the JSON array."""

        # Call OpenAI API using Emergent LLM Key
        async with httpx.AsyncClient() as client:
            response = await client.post(
                'https://api.openai.com/v1/chat/completions',
                headers={
                    'Authorization': f'Bearer {emergent_llm_key}',
                    'Content-Type': 'application/json'
                },
                json={
                    'model': 'gpt-4o-mini',
                    'messages': [
                        {'role': 'system', 'content': 'You are an expert in Carl Jung\'s 12 archetypes. Respond only with valid JSON.'},
                        {'role': 'user', 'content': prompt}
                    ],
                    'temperature': 0.7,
                    'max_tokens': 1500
                },
                timeout=30.0
            )

        if response.status_code != 200:
            logger.error(f"OpenAI API error: {response.status_code} - {response.text}")
            # Return fallback matches
            return get_fallback_matches(request.primary_archetype)

        result = response.json()
        content = result['choices'][0]['message']['content'].strip()
        
        # Parse JSON response
        # Remove markdown code blocks if present
        if content.startswith('```'):
            content = content.split('```')[1]
            if content.startswith('json'):
                content = content[4:]
        content = content.strip()
        
        matches_data = json.loads(content)
        
        # Validate and convert to CelebrityMatch objects
        matches = []
        for match in matches_data[:5]:  # Ensure only 5 matches
            try:
                matches.append(CelebrityMatch(**match))
            except Exception as e:
                logger.warning(f"Invalid match data: {e}")
                continue
        
        # If we got fewer than 5 valid matches, pad with fallbacks
        if len(matches) < 5:
            fallbacks = get_fallback_matches(request.primary_archetype)
            matches.extend(fallbacks[:(5 - len(matches))])
        
        return matches[:5]
        
    except Exception as e:
        logger.error(f"Error generating matches: {str(e)}")
        # Return fallback matches on error
        return get_fallback_matches(request.primary_archetype)


def get_fallback_matches(archetype: str) -> List[CelebrityMatch]:
    """Fallback matches if AI generation fails"""
    fallback_map = {
        'innocent': [
            CelebrityMatch(name="Taylor Swift", category="artist", description="Known for authentic storytelling and genuine connection with fans", matchReason="Embodies innocence and trust in creative process", confidence="high"),
            CelebrityMatch(name="Dove", category="brand", description="Celebrates natural beauty and authenticity", matchReason="Aligns with pure and authentic messaging", confidence="high"),
            CelebrityMatch(name="Pharrell Williams", category="artist", description="Maintains optimistic and positive creative energy", matchReason="Shares optimistic outlook and joy", confidence="medium"),
            CelebrityMatch(name="Fred Rogers", category="celebrity", description="Embodied kindness and genuine care", matchReason="Perfect example of innocent archetype", confidence="high"),
            CelebrityMatch(name="Patagonia", category="brand", description="Authentic commitment to environmental values", matchReason="True to core values and authentic", confidence="medium"),
        ],
        'creator': [
            CelebrityMatch(name="Kanye West", category="artist", description="Visionary approach to music and fashion", matchReason="Uncompromising artistic vision", confidence="high"),
            CelebrityMatch(name="Lego", category="brand", description="Empowers creative expression and imagination", matchReason="Celebrates creativity and innovation", confidence="high"),
            CelebrityMatch(name="Björk", category="artist", description="Experimental and boundary-pushing artistry", matchReason="Maintains distinctive creative vision", confidence="high"),
            CelebrityMatch(name="David Bowie", category="artist", description="Revolutionary creative reinvention", matchReason="Iconic creator archetype example", confidence="high"),
            CelebrityMatch(name="Adobe", category="brand", description="Tools for creative professionals", matchReason="Enables artistic expression", confidence="medium"),
        ],
        # Add more archetypes as needed
    }
    
    return fallback_map.get(archetype, fallback_map['creator'])

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

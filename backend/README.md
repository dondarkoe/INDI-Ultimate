# INDI Backend

FastAPI server with MongoDB and OpenAI integration.

## Tech Stack

- FastAPI (Python)
- MongoDB (Motor async driver)
- OpenAI API (via Emergent LLM Key)
- Pydantic (data validation)

## Quick Start

```bash
# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your keys

# Start server
python server.py

# Or with supervisor
sudo supervisorctl start backend
```

## API Endpoints

### Health Check
```bash
GET /api/
Response: {"message": "Hello World"}
```

### Generate Celebrity Matches
```bash
POST /api/generate-matches

Body:
{
  "primary_archetype": "creator",
  "secondary_archetype": "explorer",
  "user_profile": {
    "creativeType": "musician",
    "genres": ["Hip-Hop"],
    "goals": ["Build my brand"]
  }
}

Response: [
  {
    "name": "Kanye West",
    "category": "artist",
    "description": "Visionary approach",
    "matchReason": "Uncompromising vision",
    "confidence": "high"
  },
  // ... 4 more
]
```

## Environment Variables

```bash
# .env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="indi_database"
EMERGENT_LLM_KEY="sk-emergent-..."
```

## Testing

```bash
# Health check
curl http://localhost:8001/api/

# Test celebrity matching
curl -X POST http://localhost:8001/api/generate-matches \
  -H "Content-Type: application/json" \
  -d '{...}'
```

## Development

See [DEVELOPMENT.md](../DEVELOPMENT.md) for detailed guide.

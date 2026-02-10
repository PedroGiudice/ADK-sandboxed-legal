import uvicorn
import asyncio
import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from google.adk.runners import Runner
from google.adk.sessions import InMemorySessionService
from google.genai import types
from rust_expert_agent.agent import root_agent

app = FastAPI(title="Local Rust Expert Agent")

# Session service
session_service = InMemorySessionService()

class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = "default"

@app.post("/chat")
async def chat_endpoint(req: ChatRequest):
    session_id = req.session_id
    
    # Ensure session exists
    try:
        await session_service.create_session("local_app", "user", session_id)
    except:
        pass # Session might already exist
        
    runner = Runner(agent=root_agent, app_name="local_app", session_service=session_service)
    
    user_msg = types.Content(role="user", parts=[types.Part(text=req.message)])
    
    response_text = ""
    try:
        async for event in runner.run_async("user", session_id, user_msg):
            if event.is_final_response() and event.content:
                response_text = event.content.parts[0].text
    except Exception as e:
        # Log error for debugging
        print(f"Error executing agent: {e}")
        raise HTTPException(status_code=500, detail=str(e))
        
    return {"response": response_text}

@app.get("/health")
async def health():
    return {"status": "ok", "agent": root_agent.name}

if __name__ == "__main__":
    # Check API Key
    if not os.environ.get("GOOGLE_API_KEY"):
        print("WARNING: GOOGLE_API_KEY not found in environment!")
        
    uvicorn.run(app, host="127.0.0.1", port=8000)
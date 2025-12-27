from datetime import datetime
from uuid import UUID, uuid4
from fastapi import APIRouter, status
from pydantic import BaseModel, EmailStr, Field

router = APIRouter()

class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int

class UserResponse(BaseModel):
    id: UUID
    email: EmailStr
    first_name: str
    last_name: str
    role: str
    is_active: bool
    created_at: datetime

@router.post("/login", response_model=TokenResponse)
async def login(request: LoginRequest):
    return TokenResponse(access_token="eyJ...", refresh_token="eyJ...", expires_in=1800)

@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def register(email: EmailStr, password: str, first_name: str, last_name: str):
    return UserResponse(id=uuid4(), email=email, first_name=first_name, last_name=last_name, role="viewer", is_active=True, created_at=datetime.utcnow())

@router.post("/refresh", response_model=TokenResponse)
async def refresh_token(refresh_token: str):
    return TokenResponse(access_token="eyJ...", refresh_token="eyJ...", expires_in=1800)

@router.get("/me", response_model=UserResponse)
async def get_current_user():
    return UserResponse(id=uuid4(), email="user@audi.com", first_name="John", last_name="Doe", role="operator", is_active=True, created_at=datetime.utcnow())

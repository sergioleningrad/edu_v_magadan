from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class TripResponse(BaseModel):
    id: int
    departure_city: str
    departure_date: datetime
    transport_image_url: str
    available_seats_array: list[int]
    price: Decimal
    available_seats_number: int

    model_config = ConfigDict(from_attributes=True)


class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    fio: str = Field(min_length=3, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserResponse(BaseModel):
    id: int
    username: str
    fio: str
    email: EmailStr
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str


class OrderCreate(BaseModel):
    trip_id: int = Field(gt=0)
    passengers_seats: list[int]


class OrderResponse(BaseModel):
    id: int
    user_id: int
    trip_id: int
    passengers_seats: list[int]
    total_price: Decimal
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class OrderDetailResponse(OrderResponse):
    trip: TripResponse
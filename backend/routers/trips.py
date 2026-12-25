from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Trip
from schemas import TripResponse


router = APIRouter(
    prefix="/api/trips",
    tags=["Каталог рейсов"]
)


# Получение списка всех рейсов
@router.get("/", response_model=list[TripResponse])
def get_trips(
    db: Session = Depends(get_db)
):
    trips = (
        db.query(Trip)
        .order_by(Trip.departure_date.asc())
        .all()
    )

    return trips


# Получение одного рейса по ID
@router.get("/{trip_id}", response_model=TripResponse)
def get_trip(
    trip_id: int,
    db: Session = Depends(get_db)
):
    trip = (
        db.query(Trip)
        .filter(Trip.id == trip_id)
        .first()
    )

    if trip is None:
        raise HTTPException(
            status_code=404,
            detail="Рейс не найден"
        )

    return trip
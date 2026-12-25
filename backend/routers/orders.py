from decimal import Decimal

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from database import get_db
from models import Order, Trip, User
from schemas import OrderCreate, OrderResponse, OrderDetailResponse
from dependencies import get_current_user


router = APIRouter(
    prefix="/api/orders",
    tags=["Заказы"]
)


# Оформление заказа
@router.post(
    "/",
    response_model=OrderResponse,
    status_code=status.HTTP_201_CREATED
)
def create_order(
    order_data: OrderCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Проверяем существование рейса
    trip = (
        db.query(Trip)
        .filter(Trip.id == order_data.trip_id)
        .first()
    )

    if trip is None:
        raise HTTPException(
            status_code=404,
            detail="Рейс не найден"
        )

    # количество свободных мест
    passengers_count = len(order_data.passengers_seats)

    # Рассчитываем стоимость на сервере
    total_price = (
        trip.price * passengers_count
    )

    # Создаём заказ
    new_order = Order(
        user_id=current_user.id,
        trip_id=trip.id,
        passengers_seats=order_data.passengers_seats,
        total_price=total_price,
    )

    # Уменьшаем количество свободных мест
    trip.available_seats_array = list(
        set(trip.available_seats_array) - set(order_data.passengers_seats)
    )
    trip.available_seats_number -= passengers_count

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    return new_order


# Получение всех заказов текущего пользователя
@router.get(
    "/my",
    response_model=list[OrderDetailResponse]
)
def get_my_orders(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    orders = (
        db.query(Order)
        .options(joinedload(Order.trip))
        .filter(Order.user_id == current_user.id)
        .order_by(Order.created_at.desc())
        .all()
    )

    return orders


# Получение одного заказа текущего пользователя
@router.get(
    "/{order_id}",
    response_model=OrderDetailResponse
)
def get_order(
    order_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    order = (
        db.query(Order)
        .options(joinedload(Order.trip))
        .filter(
            Order.id == order_id,
            Order.user_id == current_user.id
        )
        .first()
    )

    if order is None:
        raise HTTPException(
            status_code=404,
            detail="Заказ не найден"
        )

    return order
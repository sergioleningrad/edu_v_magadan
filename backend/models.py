from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    Numeric,
    ForeignKey,
    JSON
)

from sqlalchemy.orm import relationship
from datetime import datetime, timezone

from database import Base


# Таблица пользователей

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String(50), nullable=False)

    fio = Column(String(100), nullable=False)

    email = Column(
        String(100),
        unique=True,
        nullable=False,
        index=True
    )

    password_hash = Column(String(255), nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )

    # Связь с заказами
    orders = relationship(
        "Order",
        back_populates="user"
    )

# Таблица транспортных рейсов

class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)

    departure_city = Column(
        String(100),
        nullable=False
    )

    departure_date = Column(
        DateTime(timezone=True),
        nullable=False
    )

    transport_image_url = Column(
        String(100),
        nullable=False
    )

    available_seats_array = Column(
        JSON,
        nullable=False,
        default=list
    )
    
    available_seats_number = Column(
        Integer,
        nullable=False,
        default=0
    )

    price = Column(
        Numeric(10, 2),
        nullable=False
    )    

    # Связь с заказами
    orders = relationship(
        "Order",
        back_populates="trip"
    )

# Таблица заказов

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)

    # Внешний ключ пользователя
    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    # Внешний ключ рейса
    trip_id = Column(
        Integer,
        ForeignKey("trips.id"),
        nullable=False
    )

    passengers_seats = Column(
        JSON,
        nullable=False,
        default=list
    )

    total_price = Column(
        Numeric(10, 2),
        nullable=False
    )

    created_at = Column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc)
    )

    # Связь с пользователем
    user = relationship(
        "User",
        back_populates="orders"
    )

    # Связь с рейсом
    trip = relationship(
        "Trip",
        back_populates="orders"
    )

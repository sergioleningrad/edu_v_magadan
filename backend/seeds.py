from datetime import datetime, timezone
from decimal import Decimal

from database import SessionLocal, Base, engine
from models import Trip


# Создаём таблицы, если они ещё не существуют
Base.metadata.create_all(bind=engine)


# ==========================================
# Тестовые данные транспортных рейсов
# ==========================================

trips_data = [

    {
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 2, 1, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },

    {
        "departure_city": "Тында",
        "departure_date": datetime(2027, 1, 2, tzinfo=timezone.utc),
        "transport_image_url": "images/car2.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("33000.00"),
        "available_seats_number": 12,
    },
    {
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 2, 3, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },
    {
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 4, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("19000.00"),
        "available_seats_number": 12,
    },
    {
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 5, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },
    {
        "departure_city": "Тында",
        "departure_date": datetime(2027, 1, 5, tzinfo=timezone.utc),
        "transport_image_url": "images/car2.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("33000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 6, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("14000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Тында",
        "departure_date": datetime(2027, 1, 6, tzinfo=timezone.utc),
        "transport_image_url": "images/car2.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("33000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 7, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 8, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 9, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13500.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 10, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Тында",
        "departure_date": datetime(2027, 1, 11, tzinfo=timezone.utc),
        "transport_image_url": "images/car2.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("33000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 12, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Тында",
        "departure_date": datetime(2027, 1, 13, tzinfo=timezone.utc),
        "transport_image_url": "images/car2.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("33000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 14, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("20000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 15, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 16, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("13000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 17, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("12000.00"),
        "available_seats_number": 12,
    },
{
        "departure_city": "Якутск",
        "departure_date": datetime(2027, 1, 18, tzinfo=timezone.utc),
        "transport_image_url": "images/car1.jpg",
        "available_seats_array": [1,2,3,4,5,6,7,8,9,10,11,12],
        "price": Decimal("10000.00"),
        "available_seats_number": 12,
    }    

]


# ==========================================
# Добавление данных в базу
# ==========================================

def seed_database():

    db = SessionLocal()

    try:

        added_count = 0

        for trip_data in trips_data:
            # возможность проверки уникальности рейсов (в данной версии будет отключена)
            #existing_trip = db.query(Trip).filter(
            #    Trip.departure_city == trip_data["departure_city"],
            #    Trip.departure_date == trip_data["departure_date"]
            #).first()

            #if existing_trip:
            #    continue

            trip = Trip(**trip_data)

            db.add(trip)

            added_count += 1

        db.commit()

        print(f"Добавлено новых рейсов: {added_count}")

        total_count = db.query(Trip).count()

        print(f"Всего рейсов в базе: {total_count}")

    except Exception as error:

        db.rollback()

        print("Ошибка при заполнении базы данных:")
        print(error)

    finally:

        db.close()


if __name__ == "__main__":
    seed_database()

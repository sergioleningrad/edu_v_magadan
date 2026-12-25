from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# Адрес базы данных SQLite
DATABASE_URL = "sqlite:///./database.db"

# Создание движка базы данных
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# Создание фабрики сессий
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Базовый класс для моделей
Base = declarative_base()


# Функция получения подключения к БД
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

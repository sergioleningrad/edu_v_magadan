from fastapi import FastAPI

from database import Base, engine
import models
from routers import trips, users, orders

from fastapi.middleware.cors import CORSMiddleware


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Edu v Magadan API",
    description="API для сайта",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.include_router(trips.router)
app.include_router(users.router)
app.include_router(orders.router)


@app.get("/")
def home():
    return {"message": "Transport API работает"}


@app.get("/health")
def health():
    return {"status": "ok"}
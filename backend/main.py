import json
import sqlite3

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()
DB = "luan.db"

# Prices are in cents. Only the backend decides them.
PRODUCTS = [
    {"id": 1, "name": "Mini Bouquet Kami (docena)", "price_cents": 6000},
    {"id": 2, "name": "Mini Ramo a tu Mano", "price_cents": 9500},
    {"id": 3, "name": "Mini Bouquet Rústico (docena)", "price_cents": 7200},
]

with sqlite3.connect(DB) as db:
    db.execute("""CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY, name TEXT, phone TEXT, address TEXT,
        items TEXT, total_cents INTEGER, status TEXT DEFAULT 'Ordered')""")


def find_product(product_id: int):
    return next((p for p in PRODUCTS if p["id"] == product_id), None)


class Item(BaseModel):
    product_id: int
    quantity: int = Field(ge=1, le=20)


class Order(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    phone: str = Field(min_length=6, max_length=20)
    address: str = Field(min_length=5, max_length=200)
    items: list[Item] = Field(min_length=1, max_length=20)


@app.get("/api/products")
def list_products():
    return PRODUCTS


@app.get("/api/products/{product_id}")
def get_product(product_id: int):
    product = find_product(product_id)
    if product is None:
        raise HTTPException(404, "Producto no encontrado")
    return product


@app.post("/api/orders", status_code=201)
def create_order(order: Order):
    total = 0
    for item in order.items:
        total += get_product(item.product_id)["price_cents"] * item.quantity
    with sqlite3.connect(DB) as db:
        cursor = db.execute(
            "INSERT INTO orders (name, phone, address, items, total_cents) VALUES (?,?,?,?,?)",
            (order.name, order.phone, order.address,
             json.dumps([i.model_dump() for i in order.items]), total),
        )
    return {"id": cursor.lastrowid, "total_cents": total}

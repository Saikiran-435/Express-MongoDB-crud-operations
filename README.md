# Express MongoDB CRUD Operations

This project is a simple **CRUD (Create, Read, Update, Delete) REST API**
built using **Node.js, Express.js, MongoDB**.

It demonstrates how to connect an Express server to MongoDB Atlas,
create APIs, and perform database operations.

---

## 🚀 Tech Stack
- Node.js
- Express.js
- MongoDB Atlas

---

## 📂 Project Features
- Connects to MongoDB Atlas using Mongoose
- Create new product records
- Fetch all products
- Fetch product by ID
- Update product by ID
- Delete product by ID
- Uses environment variables for security

---

## 📌 API Endpoints

### ➕ Add Product
**POST** `/addproducts`

Request Body:
```json
{
  "brandname": "Vivo"
}

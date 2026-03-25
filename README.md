# Inventory Management API

API quản lý tồn kho bằng **Node.js + Express + MongoDB + Mongoose**.

## 1. Yêu cầu chức năng đã làm

- Khi tạo `product` sẽ tự tạo `inventory` tương ứng.
- `GET all inventory` có `populate/join` với `product`.
- `GET inventory by ID` có `populate/join` với `product`.
- `POST /add-stock`: tăng `stock`.
- `POST /remove-stock`: giảm `stock`.
- `POST /reservation`: giảm `stock`, tăng `reserved`.
- `POST /sold`: giảm `reserved`, tăng `soldCount`.

## 2. Công nghệ

- Node.js
- Express.js
- MongoDB
- Mongoose

## 3. Cài đặt

```bash
npm install
cp .env.example .env
```

Mở file `.env` và kiểm tra:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/inventory_management_db
```

## 4. Chạy dự án

```bash
npm run dev
```

Hoặc:

```bash
npm start
```

## 5. Endpoints

### Product
- `POST /api/products`
- `GET /api/products`

### Inventory
- `GET /api/inventories`
- `GET /api/inventories/:id`
- `POST /api/inventories/add-stock`
- `POST /api/inventories/remove-stock`
- `POST /api/inventories/reservation`
- `POST /api/inventories/sold`

## 6. Body mẫu

### Tạo product
```json
{
  "name": "IPhone 16 Pro Max",
  "price": 34990000,
  "description": "Điện thoại cao cấp"
}
```

### Add stock / Remove stock / Reservation / Sold
```json
{
  "product": "PRODUCT_ID_HERE",
  "quantity": 5
}
```

## 7. Luồng test nhanh

1. Tạo product.
2. Lấy danh sách inventory để lấy `inventoryId` và `productId`.
3. Gọi add-stock.
4. Gọi remove-stock.
5. Gọi reservation.
6. Gọi sold.
7. Gọi get inventory by ID để kiểm tra kết quả cuối.

## 8. Git

```bash
git init
git add .
git commit -m "Initial commit inventory api"
git branch -M main
git remote add origin <YOUR_GIT_URL>
git push -u origin main
```

## 9. Postman

Import file:

- `postman/Inventory-Management-API.postman_collection.json`


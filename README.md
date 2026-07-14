# Cartingo — Multi-Vendor E-Commerce Platform

**Major Project (23ONMCR-753)**  
Master of Computer Applications — Fourth Semester  
Centre for Distance & Online Education, Chandigarh University

**GitHub:** https://github.com/vinayaknolastname/cartingo

**Assignment soft copy (DOCX):** `docs/Vinayak_23ONMCR-753_Major_Project.docx`

---

## 1. Project Title

**Cartingo: A Multi-Vendor E-Commerce Web Application**

## 2. Objective

To design and develop a multi-vendor e-commerce web application with:

- Customer storefront (browse, cart, orders, ratings)
- Store owner dashboard (products, orders)
- Admin panel (approve stores, coupons, analytics)
- **MySQL RDBMS** managed by a **Node.js (Express) backend API**

## 3. Broad Area of Application

- Database Management Systems
- Software Engineering
- Application Development Technologies

## 4. Resources Required

### Hardware

- Processor: Pentium-IV or above
- RAM: 2 GB minimum (8 GB recommended)
- Hard Disk: 40 GB free space

### Software

| Category | Technology |
|---|---|
| Front-end / IDE | Visual Studio Code, Next.js, Tailwind CSS |
| Coding Technology | JavaScript (React / Next.js + Node.js) |
| Backend | Node.js + Express.js |
| RDBMS | MySQL 8 |
| State Management | Redux Toolkit |
| Operating System | Windows 10 / macOS / Linux |
| Runtime | Node.js (LTS), Docker (for MySQL) |

## 5. Architecture

```
Next.js Frontend (port 3000)
        |
        | HTTP REST
        v
Express API Server (port 5000)
        |
        | mysql2
        v
MySQL Database (port 3306)
```

### MySQL Tables

`users`, `stores`, `products`, `addresses`, `coupons`, `orders`, `order_items`, `ratings`

## 6. How to Run

### Step 1 — Start MySQL (Docker)

```bash
npm run db:up
```

### Step 2 — Install backend packages & create tables

```bash
cd server
npm install
npm run db:init
npm run db:seed
cd ..
```

### Step 3 — Start backend API

```bash
npm run dev:server
```

API: [http://localhost:5000](http://localhost:5000)

### Step 4 — Start frontend

```bash
npm install
npm run dev
```

App: [http://localhost:3000](http://localhost:3000)

### Useful coupon codes (seeded)

`OFF20`, `NEW20`, `OFF10`

| Role | Routes |
|---|---|
| Customer | `/`, `/shop`, `/cart`, `/orders` |
| Store Owner | `/store`, `/store/add-product`, `/store/orders` |
| Admin | `/admin`, `/admin/approve`, `/admin/coupons` |

### Database credentials (local Docker)

- Host: `127.0.0.1`
- Port: `3306`
- Database: `gocart`
- User: `gocart`
- Password: `gocart123`

## 7. Project Report Structure (university guidelines)

1. Title Page  
2. Certificate  
3. Declaration  
4. Acknowledgement  
5. Abstract  
6. Table of Contents  
7. Introduction  
8. SDLC of the Project  
9. Design  
10. Coding & Implementation  
11. Testing  
12. Application  
13. Conclusion  
14. Bibliography (APA Style)

---

*This project is submitted as an individual Major Project for course code 23ONMCR-753.*

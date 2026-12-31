# 🎮 Video Game Store — Full-Stack E-Commerce Application

A full-stack video game e-commerce web application built with **Java, Spring Boot, MySQL, and React**. The platform features JWT authentication with role-based access control, dynamic product search and filtering (by category, genre, and price range), a persistent database-backed shopping cart, user profile management, and complete checkout and order history workflows.

---

## 📸 Screenshots

| Storefront & Product Filters | Shopping Cart |
| :---: | :---: |
| ![Storefront and Filters](screenshots/storefront.png) | ![Shopping Cart](screenshots/cart.png) |
| **Order Confirmation** | **Order History** |
| ![Order Confirmation](screenshots/order-confirmation.png) | ![Order History](screenshots/order-history.png) |

---

## 📂 Repository Structure

```text
video-game-store/
├── capstone-api-starter/             # Spring Boot REST API backend
├── capstone-client-videogamestore/   # React frontend application
├── capstone-insomnia-collection.yaml # Insomnia API test collection
└── screenshots/                      # Application UI screenshots
```

---

## ✨ Key Features

* **Authentication & Authorization:** Secure user registration (`Create Account`) and JWT-based login modals with role-based access control (`USER` vs. `ADMIN`).
* **Category, Genre & Price Filtering:** Browse the catalog and filter products dynamically by category, genre, and price sliders. Admins can create, update, and delete categories and products.
* **Persistent Shopping Cart:** Authenticated users can add items, increment quantities, update counts, and clear their cart, with all state saved in MySQL across sessions.
* **User Profile Management:** Dedicated `/profile` view allowing authenticated users to retrieve and update their contact and shipping details (name, phone, email, address, city, state, zip).
* **Checkout & Order History:** Seamless conversion of shopping cart items into finalized orders with itemized line items, an order confirmation summary, automatic post-checkout cart clearing, and a **My Orders** history view.
* **Modern Gaming UI:** Dark-themed React storefront with responsive product cards, standardized box-art sizing, and live navbar cart badge updates.

---

## 🛠️ Tech Stack

* **Backend:** Java, Spring Boot (Spring Web, Spring Security, JWT, Spring Data JPA), OpenAPI / Swagger UI
* **Frontend:** React, Axios, CSS
* **Database:** MySQL
* **API Testing & Tools:** Insomnia, Maven, Git

---

## 🏗️ Project Architecture & Development Phases

The backend follows a clean layered architecture (**Controllers → Services → Repositories → Models/Entities**):

* **Phase 1 — Categories Management:** Built `CategoriesController` endpoints to retrieve all categories, fetch single categories, list products by category, and restrict `POST`/`PUT`/`DELETE` operations to `ADMIN` users.
* **Phase 2 — Product Search & Update Fixes:** Corrected search query logic so all matching database products return accurately, and resolved a persistence bug where product stock updates were not saving properly alongside price and description changes.
* **Phase 3 — Persistent Shopping Cart:** Implemented user-specific cart endpoints (`GET`, `POST`, `PUT`, `DELETE`) backed by MySQL. Resolved `ResponseEntity` type mismatches and added `@Transactional` annotations to handle database deletion operations safely.
* **Phase 4 — User Profile:** Created `ProfileController` and `ProfileService` (`GET /profile`, `PUT /profile`) so authenticated users can securely retrieve and update their own profile information.
* **Phase 5 — Checkout & Order Processing:** Designed `orders` and `order_line_items` tables, entities, and repositories. Implemented `POST /orders` to convert active cart items into saved order records, clear the cart upon checkout, and allow users to view previous orders.
* **Frontend & UI Enhancements:** Redesigned the React storefront with a modern dark gaming theme, standardized product image sizing/backgrounds, fixed image filename/URL mismatches, and debugged maximum price filter state syncing with the backend API.

---

## 🔌 API Endpoints Overview

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` / `/login` | Public | Register a new account or authenticate |
| `GET` | `/categories` | Public | Retrieve all game categories |
| `GET` | `/categories/{id}/products` | Public | Retrieve all products in a category |
| `POST` / `PUT` / `DELETE` | `/categories` | `ADMIN` | Create, update, or delete categories |
| `GET` | `/products` | Public | Search and filter games (category, genre, min/max price) |
| `GET` / `POST` / `PUT` / `DELETE` | `/cart` | Authenticated | View, add to, update quantities, or clear cart |
| `GET` / `PUT` | `/profile` | Authenticated | View or update current user's profile |
| `POST` / `GET` | `/orders` | Authenticated | Place a checkout order or view order history |

> Interactive API documentation is also available at `http://localhost:8080/swagger-ui.html` when the backend server is running.

---

## 🚀 Getting Started

### Prerequisites
* **JDK 17+**
* **Node.js & npm**
* **MySQL Server**

### Backend Setup (`capstone-api-starter`)
1. **Clone the repository**
   ```bash
   git clone https://github.com/YearUpFall26-MohamedAlokr/video-game-store.git
   cd video-game-store/capstone-api-starter
   ```
2. **Configure the database**
   Create a MySQL database named `videogamestore` and update `src/main/resources/application.properties` with your MySQL credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/videogamestore
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   ```
3. **Run the Spring Boot server** (starts on `http://localhost:8080`)
   ```bash
   ./mvnw spring-boot:run
   ```

### Frontend Setup (`capstone-client-videogamestore`)
1. **Navigate to the client directory and install dependencies**
   ```bash
   cd ../capstone-client-videogamestore
   npm install
   ```
2. **Start the React development server**
   ```bash
   npm start
   ```

---

## 🧪 API Testing with Insomnia
This repository includes a pre-configured Insomnia test collection (`capstone-insomnia-collection.yaml`) in the root directory. Import this file into **Insomnia** to test authentication, role-restricted category routes, product search filters, cart persistence, profile updates, and order checkout flows.

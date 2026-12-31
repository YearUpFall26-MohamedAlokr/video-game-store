# Video Game Store

Full-stack e-commerce web app built with Java, Spring Boot, MySQL, and React. Includes JWT login, role-based access, product filtering, a persistent shopping cart, user profiles, and order checkout.

## Screenshots

### Storefront & Filters
![Storefront & Filters](screenshots/storefront.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Order Confirmation
![Order Confirmation](screenshots/order-confirmation.png)

### Order History
![Order History](screenshots/order-history.png)

## Project Layout

* `capstone-api-starter/` — Spring Boot REST API
* `capstone-client-videogamestore/` — React frontend
* `capstone-insomnia-collection.yaml` — Insomnia API test suite
* `screenshots/` — UI screenshots

## Core Features

* **Auth & Roles:** User registration and JWT login supporting `USER` and `ADMIN` permissions.
* **Catalog & Filters:** Search games and filter by category, genre, and price range; admins manage categories and inventory.
* **Shopping Cart:** Database-backed cart for logged-in users with quantity updates, clearing, and session persistence.
* **Profiles & Checkout:** View or edit profile details, convert active carts into itemized orders, and review past purchases.

## Tech Stack

* **Backend:** Java, Spring Boot, Spring Security, Spring Data JPA, Swagger UI
* **Frontend:** React, Axios, CSS
* **Database & Tools:** MySQL, Maven, Git, Insomnia

## Main Endpoints

* `POST /register` & `POST /login` — Account signup and authentication
* `GET /categories` & `GET /categories/{id}/products` — Public category browsing (`POST`/`PUT`/`DELETE` require `ADMIN`)
* `GET /products` — Search and filter products
* `GET / POST / PUT / DELETE /cart` — Manage authenticated user cart
* `GET / PUT /profile` — View and update user profile
* `POST / GET /orders` — Place orders and view order history

*(Swagger UI runs at `http://localhost:8080/swagger-ui.html` when the API is active.)*

## Local Setup

### 1. Backend
1. Clone the repo and enter `capstone-api-starter`.
2. Create a MySQL schema named `videogamestore` and set your username and password in `src/main/resources/application.properties`.
3. Start the API on port `8080`:
   ```bash
   ./mvnw spring-boot:run
   ```

### 2. Frontend
1. Open `capstone-client-videogamestore` and install packages:
   ```bash
   npm install
   ```
2. Launch the React app:
   ```bash
   npm start
   ```

## Testing
Import `capstone-insomnia-collection.yaml` into Insomnia to run endpoint and role-permission checks.

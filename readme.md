# Booklt: Experiences & Slots - Backend API

[cite_start]This repository contains the backend service for the Fullstack Intern Assignment, "Booklt: Experiences & Slots"[cite: 2].

[cite_start]The API is built to manage experience data, slot availability, and handle the booking and promo code validation logic, including crucial double-booking prevention[cite: 31, 40].

## 💻 Tech Stack

* [cite_start]**Framework:** Node.js + Express [cite: 29]
* **Language:** TypeScript
* [cite_start]**Database:** MongoDB (using Mongoose ODM) [cite: 30]
* **Deployment:** Render

## ⚙️ Local Setup and Installation

### Prerequisites

* Node.js (v18+)
* MongoDB (local instance or cloud URI)

### Steps

1.  **Clone the Repository**
    ```bash
    git clone [Your-GitHub-Repo-Link]
    cd booklt-backend
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a file named **`.env`** in the root directory and add your database configuration:
    ```
    # .env
    PORT=4000
    MONGODB_URI="[YOUR_LOCAL_OR_ATLAS_MONGODB_URI]"
    ```
    *Ensure you replace the placeholder with your actual MongoDB connection string.*

4.  **Seed the Database**
    Run the seeder script to populate your database with initial data for Experiences and Slots. This is required for API testing.
    ```bash
    npm run seed
    ```

5.  **Start the Server**
    Start the development server using `nodemon` for automatic restarts:
    ```bash
    npm run dev
    ```
    The server will be running at `http://localhost:4000`.

## 📌 API Endpoints

[cite_start]The backend exposes the following minimum required endpoints[cite: 31]:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/experiences` | [cite_start]Returns a list of all experiences for the Home Page[cite: 32]. |
| `GET` | `/experiences/:id` | [cite_start]Returns details and current slot availability for an experience[cite: 33]. |
| `POST` | `/promo/validate` | [cite_start]Validates a promo code (e.g., `SAVE10`, `FLAT100`) and calculates the discount[cite: 36]. |
| `POST` | `/bookings` | [cite_start]Accepts booking details, validates capacity, prevents double-booking, and stores the booking[cite: 34, 40]. |

## 🚀 Deployment Instructions

[cite_start]The service is hosted on **Render** for live review[cite: 48, 49].

1.  The `Build Command` is set to `npm install`.
2.  The `Start Command` is set to `ts-node src/server.ts`.
3.  The production `MONGODB_URI` is stored as a secret environment variable on the Render dashboard.

---

The backend is fully documented and ready for deployment. Would you like to **initialize the Frontend project** now using **React, TypeScript, and TailwindCSS**?
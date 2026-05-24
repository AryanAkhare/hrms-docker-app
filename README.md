# HRMS System (JWT Complete)

This is a complete Human Resource Management System (HRMS) featuring a **Spring Boot Backend** with JWT authentication and a **React Frontend**. The entire project is containerized using Docker for extremely easy setup and execution.

## 🚀 Prerequisites

You only need one thing installed on your machine to run this entire project:
* [Docker Desktop](https://www.docker.com/products/docker-desktop)

## 🛠️ How to Run

1. Open your terminal in this root directory (where the `docker-compose.yml` file is).
2. Run the following command to build and start the project in the background:
   ```bash
   docker compose up -d --build
   ```

## 🌐 Accessing the Application

Once the containers are successfully running, you can access the application here:

* **Frontend UI:** [http://localhost](http://localhost)
* **Backend API:** `http://localhost:8080`

## 🗄️ Database Access (H2 Console)

This project uses an in-memory H2 database. You can view your tables and run SQL queries through the web console:

1. Go to: [http://localhost:8080/h2-console](http://localhost:8080/h2-console)
2. Enter the following credentials:
   * **JDBC URL:** `jdbc:h2:mem:hr_management`
   * **User Name:** `sa`
   * **Password:** *(Leave blank)*
3. Click **Connect**

*(Note: Data is wiped when the backend container is completely removed, as it is an in-memory database).*

## ⏸️ Stopping the Project

To temporarily pause the project (preserves state):
```bash
docker compose stop
```
*(Use `docker compose start` to resume).*

To completely shut down and clean up the containers:
```bash
docker compose down
```

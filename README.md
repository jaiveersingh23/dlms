# Diagnostic Laboratory Management System (DLMS)

A comprehensive microservices-based application for managing a diagnostic laboratory. This system allows staff to manage patient visits, test ordering, sample collection, result entry, and report generation through a centralized Staff Portal.

## 🚀 How It Works

The system is designed as a **Staff-Only Portal** to streamline laboratory operations:

1.  **Staff Authentication**: Lab technicians and admins log in via the secure portal.
2.  **Task Creation**: Staff creates a "Lab Task" (Visit) for a patient by entering their details and selecting required tests from the **Catalog**.
3.  **Sample Collection**: The system identifies required samples (e.g., Blood, Urine). Staff marks samples as collected.
4.  **Processing**: The task moves to the processing stage.
5.  **Result Entry**: Staff enters the test results. The system automatically fetches reference ranges and units from the catalog.
6.  **Reporting**: A PDF report is generated and available for download, complete with patient details and verified results.

## 🏗️ Architecture & Microservices

The backend consists of loosely coupled Spring Boot microservices, communicating via REST (Feign Clients) and Async Messaging (RabbitMQ).

| Service | Port | Database | Description |
| :--- | :--- | :--- | :--- |
| **Discovery Service** | 8761 | - | Eureka Server for service registry and discovery. |
| **API Gateway** | 8080 | - | Single entry point, handling routing, CORS, and load balancing. |
| **Auth Service** | 8081 | Postgres | Handles staff authentication and JWT token management. |
| **Catalog Service** | 8083 | MongoDB | Manages the list of available tests, prices, reference ranges, and units. |
| **Lab Service** | 8088 | MongoDB | Core service for managing Lab Tasks (Visits), workflow status, and results. |
| **Report Service** | 8087 | - | Generates PDF reports using OpenPDF by aggregating data from Lab and Catalog services. |
| **Sample Service** | 8085 | Postgres | Manages unique sample barcodes and tracking (integrated into Lab flow). |
| **Patient Service** | 8082 | Postgres | (Legacy) Manages patient profiles. |
| **Appointment Service**| 8084 | Postgres | (Legacy) Manages appointment booking slots. |
| **Billing Service** | 8086 | Postgres | Manages invoicing and payments. |
| **Audit Service** | 8089 | Postgres | Logs critical system events for compliance. |

## 🛠️ Technology Stack

### Backend
-   **Framework**: Java 17, Spring Boot 3.2.3
-   **Cloud Native**: Spring Cloud Gateway, Netflix Eureka, OpenFeign
-   **Databases**: PostgreSQL (Relational), MongoDB (Document)
-   **Messaging**: RabbitMQ (Event-driven architecture)
-   **PDF Engine**: OpenPDF (LibrePDF)

### Frontend
-   **Framework**: React (Vite)
-   **Styling**: Vanilla CSS / Custom Design System
-   **HTTP Client**: Axios
-   **Icons**: Lucide React

### Infrastructure / DevOps
-   **Containerization**: Docker
-   **Orchestration**: Docker Compose

## 🏁 Getting Started

### Prerequisites
-   Docker & Docker Compose installed.
-   Java 17 (optional, if running locally).
-   Node.js (optional, if running frontend locally).

### Running the Application (Docker)

The easiest way to run the entire system is via Docker Compose.

1.  **Build and Start**:
    ```bash
    docker-compose up --build
    ```
    *This may take a few minutes to download images and build the JAR files.*

2.  **Access the Application**:
    -   Frontend: `http://localhost:3000`
    -   API Gateway: `http://localhost:8080`
    -   Eureka Dashboard: `http://localhost:8761`

3.  **Setup Data**:
    -   Login as Staff (Register a new account or use existing).
    -   Go to Dashboard.
    -   If the Test Catalog is empty, click **"Populate Default Tests"** to seed the database.

## 🧪 Running Tests

Since the application runs in Docker, you can run unit tests using a temporary Maven container without installing Java/Maven locally:

```bash
docker run --rm -v "d:\mslab\dlms\lab-service:/app" -w /app maven:3.9-eclipse-temurin-17 mvn test
```
*Note: Adjust the path `d:\mslab\dlms\lab-service` if your project location differs.*

## 📝 Usage Guide

1.  **Register/Login**: Use the Auth page to enter the system.
2.  **New Task**: Click "New Task", fill in Patient info, check the boxes for tests (e.g., CBC, Lipid Profile). Review "Required Samples".
3.  **Workflow**:
    -   Find the task in the list.
    -   Update status: `PENDING` -> `SAMPLE_COLLECTED` -> `PROCESSING` -> `COMPLETED`.
4.  **Results**: Click "Enter Results" to input values.
5.  **Download**: Once `COMPLETED`, click "Download" to get the Report PDF.

---
*Created for MS Lab DLMS Project*

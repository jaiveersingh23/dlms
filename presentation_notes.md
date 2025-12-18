# 🩺 DLMS Project Presentation Notes

## 1. Introduction
*   **Project Title**: Diagnostic Laboratory Management System (DLMS)
*   **Goal**: To modernize and streamline the operations of a diagnostic pathology lab by moving from manual processes to a digital, microservices-based Staff Portal.

## 2. Problem Statement
*   Traditional lab management is often paper-based or relies on monolithic legacy systems.
*   Challenges include: Hard to scale, manual result entry errors, lack of centralized tracking, and difficult report generation.

## 3. The Solution: Staff-Only Portal
We built a specific **Staff Portal** focused on Lab Technicians and Administrators.
*   **Centralized Dashboard**: A single view to manage all patient visits and test orders.
*   **Workflow Tracking**: Tracks status from `PENDING` -> `SAMPLE_COLLECTED` -> `PROCESSING` -> `COMPLETED`.
*   **Automated Reporting**: Instantly generates professional PDF reports with verified results and reference ranges.

## 4. Technical Architecture (The "Wow" Factor)
This is not just a simple web app; it is a **Distributed Microservices System** designed for scale.

*   **Backend**: Java **Spring Boot** (Robust, Scalable).
    *   **Microservices**: decomposed into specific domains:
        *   `Auth Service`: Security & JWT.
        *   `Catalog Service`: Manages Test definitions (Prices, Units, Ranges).
        *   `Lab Service`: Core workflow engine (Mongo DB).
        *   `Report Service`: PDF Generation engine.
    *   **Communication**: Services talk via **REST (Feign Clients)** and **RabbitMQ** (Messaging).
    *   **Discovery**: **Netflix Eureka** for dynamic service registration.
    *   **Gateway**: **Spring Cloud Gateway** as the single entry door.
*   **Frontend**: modern **React** application (Vite) with a custom Glassmorphism UI design.
*   **Infrastructure**: Fully containerized using **Docker** & **Docker Compose**.

## 5. Key Features Demo
1.  **Smart Catalog**: Populates test details (Ranges, Units) automatically.
2.  **Tasks & Workflow**: Intuitive UI to move patients through the lab process.
3.  **Result Validation**: Staff enters raw data; system maps it to the report format.
4.  **Instant PDF**: One-click download of final patient reports.

## 6. Business Impact
*   **Efficiency**: Reduces turnaround time for test results.
*   **Accuracy**: Minimizes human error in report typing.
*   **Security**: Role-Based Access ensures only authorized staff see patient data.

## 7. Future Scope
*   Patient-facing Mobile App.
*   SMS/Email notifications for ready reports.
*   Integration with Hospital Information Systems (HIS).

## 8. Technology Rationale (Why we chose this stack)

### 🐘 Why PostgreSQL? (Relational DB)
*   **Use Case**: Auth Service (Users/Roles), Billing, Audit.
*   **Reason**: These modules require strict **ACID compliance** and structured relationships. For example, financial transactions (Billing) cannot risk data inconsistency, and User roles are highly structured.

### 🍃 Why MongoDB? (NoSQL DB)
*   **Use Case**: Lab Service (Tests & Results), Catalog.
*   **Reason**: Medical data is highly **variable**. A Blood Test has different result parameters than a Urine Test. MongoDB's **flexible schema (JSON)** allows us to store diverse result structures without creating hundreds of SQL tables with null columns.

### 🐰 Why RabbitMQ? (Message Broker)
*   **Use Case**: Inter-service communication.
*   **Reason**: It allows **Asynchronous Decoupling**. When a Lab request is made, we don't want the user to wait for the Notification Service or Billing Service to respond immediately. The Lab Service drops a message in the queue ("Order Placed") and returns success. Other services pick it up when they are ready. This makes the system **faster** and **more resilient** (if Billing is down, Lab doesn't crash).

## 9. Routing breakdown (How requests travel)

### Backend Routing (API Gateway)
All traffic enters through the **API Gateway** on Port `8080`. It acts as a traffic cop.
*   **Authentication**: `http://gateway:8080/auth/**`  ➡️  `auth-service`
*   **Lab Operations**: `http://gateway:8080/api/lab/**`  ➡️  `lab-service`
*   **Catalog**: `http://gateway:8080/api/catalog/**`  ➡️  `catalog-service` (Prefix `/api` is stripped)
*   **Reports**: `http://gateway:8080/api/reports/**`  ➡️  `report-service`

*Note: The Gateway uses **Netflix Eureka** to find the IP addresses of these services dynamically (Service Discovery), so we don't hardcode them.*

### Frontend Routing (React)
The browser manages the UI navigation:
*   `/auth`  ➡️  **Login Page**
*   `/dashboard/lab`  ➡️  **Staff Dashboard** (Protected, requires Login)
*   `*` (Any other path)  ➡️  Redirects to Login.

## 10. Audit Service (Compliance)
*   **Purpose**: In medical systems (HIPAA/GDPR), every action (e.g., "Who viewed Patient X's report?") must be logged.
*   **Implementation**: A dedicated microservice (`audit-service`) with a PostgreSQL database (`audit_db`). It is designed to consume messaging events (like `USER_LOGIN`, `REPORT_VIEWED`) and store them immutably.
*   **Current State**: The foundation (Database, Entity, Microservice) is deployed and ready to ingest logs.

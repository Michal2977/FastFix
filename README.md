# FastFix – Service Management System

**FastFix** is a full-stack web application designed to manage the daily operations of a device repair service.

The system provides tools for handling repair orders, device intake, customers, employees,
materials and deliveries. 
It includes a dashboard with role-based access control, 
allowing different employees to perform operations according to their assigned permissions.

## Key Features

### Dashboard and Order Management

- Dashboard with an overview of service operations.
- Create and manage repair orders.
- Track orders through different statuses: ACCEPTED, IN_PROGRESS, COMPLETED and CLOSED.
- View all orders and filter them by status.
- Search orders.
- Pagination for order lists.
- View detailed order information.
- Soft deletion and management of deleted records.

### Device and Customer Management

- Register devices submitted for repair.
- Store device information, including type, model, manufacturer and serial number.
- Manage customer information and contact details.
- Associate multiple devices with a single service intake.
- View device intake history.

### Material and Inventory Management

- Add and manage materials.
- Monitor available material quantities.
- Update material information.
- Track material usage and inventory levels.
- Manage deleted materials.

### Delivery Management

- Register incoming material deliveries.
- Automatically update inventory quantities after deliveries.
- View delivery history.
- Access detailed delivery information.

### Employee Management

- Create and manage employee accounts.
- View employee information.
- Manage employee roles and permissions.
- Support multiple employee roles:
    - Administrator
    - Manager
    - Receptionist
    - Technician
- Manage employee account status.

### Authentication and Security

- User authentication and authorization.
- JWT-based authentication.
- Role-Based Access Control (RBAC).
- Secure access to application endpoints using Spring Security.
- Input validation using Jakarta Bean Validation.

### Additional Features

- Email service integration.
- PDF document generation.
- Responsive user interface for desktop and mobile devices.

## Tech Stack

### Backend

- Java 17
- Spring Boot 4
- Spring Web MVC – REST API development
- Spring Data JPA – data access
- Spring Data JDBC
- Hibernate – ORM
- Spring Security – authentication and authorization
- Spring Validation – input validation
- Spring Mail – email integration
- Thymeleaf
- Lombok
- Maven – dependency management and build automation

### Frontend

- React
- TypeScript
- HTML5
- CSS3
- Vite – frontend development and build tool

### Database

- MySQL

### Authentication and Security

- JWT (JSON Web Token)
- Spring Security
- Role-Based Access Control (RBAC)

### Integrations and Document Handling

- Email notifications using Spring Mail
- PDF generation using OpenPDF

### Development Tools

- IntelliJ IDEA
- Visual Studio Code
- Git and GitHub
- MySQL Workbench
- npm

## Running the Application

### Prerequisites

- Java 17 or newer
- Node.js
- npm
- MySQL
- Maven

### Backend

1. Clone the repository:

   ```bash
   git clone https://github.com/Michal2977/FastFix.git
   ```

2. Open the project in IntelliJ IDEA.

3. Create a MySQL database.

4. Configure the database connection in `application.properties`.

5. Configure the required application settings and credentials.

6. Run the Spring Boot application.

### Frontend

1. Open a terminal.

2. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## About the Project

FastFix was developed as an independent full-stack project to practice backend and frontend development, 
database design, application security and the implementation of business logic.

The main goal was to build a practical system that supports the daily workflow of a device repair service, 
from accepting devices and managing repair orders to tracking inventory and material deliveries.

## Application Screenshots

### 1. Dashboard

The main dashboard provides an overview of service operations, displaying key information about orders, available materials and employees. It also provides access to the main management sections.

![Dashboard](screenshots/Dashboard.png)

### 2. Order Management

The order management page displays all repair orders, including their status, order number, customer, quantity and creation date. It provides search functionality, pagination and order management actions.

![Orders](screenshots/orders.png)

### 3. Create Order

The order creation form allows employees to register new service orders and enter customer and device information.

![Create Order](screenshots/create-order.png)

### 4. Material Details

The material details page displays detailed information about a selected material, including its name, description, 
available quantity and other relevant material data. It also provides access to material management operations.

![Material Details](screenshots/material-details.png)

### 5. Material Delivery History

The delivery history page provides an overview of incoming material deliveries, including delivery records and related information.

![Material Delivery History](screenshots/material-delviery-hisotry.png)

### 6. Employee Management

The employee information page displays employee details and provides access to employee account management.

![Employee Information](screenshots/employee-information.png)

### 7. Communication

The conversation page provides a messaging interface for communication within the application.

![Conversation](screenshots/conversation.png)


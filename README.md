# ⚙️ Finansio Backend — Powering Smarter Financial Management

### 🚀 Secure. Scalable. Reliable. Built for Better Financial Decisions.

![Node.js](https://img.shields.io/badge/Node.js-Backend_Runtime-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-REST_API-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Render](https://img.shields.io/badge/Deployed_on-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)

---

## 🌐 Live Deployment

Finansio is deployed using two hosting platforms, providing access to its frontend and backend services.

| Component | Hosting Platform | Live URL |
|---|---|---|
| Frontend | Netlify | [finansioapp.netlify.app](https://finansioapp.netlify.app/) |
| Backend | Render | [backend-projectexpense.onrender.com](https://backend-projectexpense.onrender.com) |
| Database | MongoDB | MongoDB connection configured through environment variables |

### 🚀 Explore the Application

**Frontend:** [https://finansioapp.netlify.app/](https://finansioapp.netlify.app/)

**Backend:** [https://backend-projectexpense.onrender.com](https://backend-projectexpense.onrender.com)

The frontend communicates with the backend through REST APIs to provide the complete Finansio experience.

---

## 🌟 About the Project

**Finansio Backend** is the server-side foundation of the Finansio personal finance management application.

It is developed using Node.js, Express.js, and MongoDB to handle application logic, process client requests, manage financial records, and provide secure communication between the frontend and database.

The backend follows a REST API-based architecture, allowing the React frontend to interact with different financial management modules through HTTP requests.

From user authentication to automated recurring EMI expense generation, the backend handles the essential operations required to make Finansio a functional personal finance management platform.

### 💡 Our Vision

To build a reliable and secure backend infrastructure that simplifies financial management, supports efficient data handling, and provides a strong foundation for future financial technology enhancements.

---

## ✨ Key Features

### 🔐 1. User Authentication & Authorization

Finansio provides an authentication system to manage user accounts and protect personal financial information.

**Features:**

- **User Registration:** Register new users with personal details.
- **Duplicate User Validation:** Prevent duplicate username and email registrations.
- **Password Hashing:** Hash user passwords using Bcrypt.js before storing them in MongoDB.
- **User Login:** Authenticate registered users.
- **JWT Authentication:** Generate JSON Web Tokens for authenticated users.
- **Token Verification:** Verify JWT tokens using authentication middleware.
- **Protected API Routes:** Restrict access to private endpoints based on authentication.
- **Secure Sign-out Verification:** Verify the user's password before completing the sign-out process.

### 💸 2. Expense Management

The expense management module handles the creation and storage of users' expense records.

**Features:**

- Add new expense records.
- Store expense amounts and dates.
- Categorize expenses.
- Associate expense records with individual users.
- Retrieve expense information through backend APIs.
- Maintain organized financial transaction records.

### 💰 3. Income Management

The income management module handles users' income-related information.

**Features:**

- Manage income records.
- Store financial inflow information.
- Associate income information with users.
- Provide backend API integration for income management.

### 🎯 4. Budget Management

The budget management module provides backend functionality for managing personal spending plans.

**Features:**

- Create and manage budget records.
- Store budget-related information.
- Associate budgets with individual users.
- Support frontend integration through REST APIs.

### 🚀 5. Financial Goal Planning

The financial planning module allows users to create and manage their financial objectives.

**Features:**

- Create personalized financial goals.
- Store goal descriptions and target amounts.
- Define the duration for achieving financial goals.
- Associate financial goals with authenticated users.
- Retrieve previously created goals.
- Provide structured financial goal information to the frontend.

### 🔄 6. Recurring Expenses & EMI Automation

One of the important backend features of Finansio is recurring EMI management.

This module handles recurring payment information and automatically generates corresponding expense records through a scheduled cron job.

**Features:**

- Create recurring EMI records.
- Store EMI amounts.
- Define the total number of payments.
- Configure the first EMI payment date.
- Support different EMI payment intervals.
- Validate EMI amounts and payment counts.
- Schedule recurring expense generation.
- Automatically create normal expense records when EMI payments become due.
- Maintain recurring payment information in MongoDB.

**Automation Workflow:**

1. The user submits recurring EMI details through the frontend.
2. The backend validates the submitted information.
3. The recurring EMI record is stored in MongoDB.
4. A scheduled cron job checks recurring payment schedules.
5. When an EMI becomes due, the backend generates the corresponding expense entry.
6. The recurring payment process continues according to the configured schedule and remaining payments.

### 🔍 7. Email Validation

Finansio includes an email-checking API to validate whether an email address is already registered.

**Features:**

- Accept email addresses from the frontend.
- Normalize email addresses before checking.
- Search for existing users in MongoDB.
- Return appropriate responses based on email availability.
- Handle validation errors gracefully.

### 🛡️ 8. Middleware & Error Handling

The backend uses middleware to handle authentication and request processing.

**Features:**

- JWT-based authentication middleware.
- Authorization header validation.
- Token verification using the JWT secret.
- User information extraction from decoded tokens.
- Protected route access.
- HTTP status codes for different request outcomes.
- Error handling with meaningful JSON responses.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and REST API development |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JavaScript ES Modules | Modular backend architecture |
| JWT | User authentication |
| Bcrypt.js | Password hashing and verification |
| Node-Cron | Scheduled recurring expense automation |
| CORS | Cross-origin resource sharing |
| Dotenv | Environment variable management |
| Render | Backend deployment and hosting |
| Netlify | Frontend deployment and hosting |

---

## 🏗️ Backend Architecture

Finansio follows a modular backend architecture that separates application responsibilities into different layers.

```text
React + TypeScript Frontend
       (Netlify)
            |
            | HTTPS Requests
            v
      Express Server
        (Render)
            |
            v
          Routes
            |
            v
        Middleware
            |
            v
        Controllers
            |
            v
         Mongoose
            |
            v
          MongoDB
```

### Architecture Explanation

- **Frontend:** Sends HTTP requests to the backend REST APIs.
- **Express Server:** Receives and processes incoming requests.
- **Routes:** Direct requests to the appropriate controller.
- **Middleware:** Handles authentication and request verification.
- **Controllers:** Implement application business logic.
- **Mongoose:** Interacts with MongoDB using models and schemas.
- **MongoDB:** Stores user and financial information.

---
Deployed backend URL:

[https://backend-projectexpense.onrender.com](https://backend-projectexpense.onrender.com)

---

## 🌍 Production Deployment

Finansio uses **Netlify** for frontend hosting and **Render** for backend hosting.

### Deployment Configuration

| Component | Platform | URL |
|---|---|---|
| Frontend | Netlify | [finansioapp.netlify.app](https://finansioapp.netlify.app/) |
| Backend | Render | [backend-projectexpense.onrender.com](https://backend-projectexpense.onrender.com) |
| Database | MongoDB | Configured through environment variables |

### Backend Deployment on Render

The backend is hosted on Render, allowing the frontend application to communicate with the server through its deployed HTTPS endpoint.

**Production Backend URL:**

[https://backend-projectexpense.onrender.com](https://backend-projectexpense.onrender.com)

The backend uses environment variables for database connectivity, authentication secrets, and server configuration.

### Frontend and Backend Communication

The deployed frontend communicates with the Render backend through REST API requests.

**Frontend URL:**

https://finansioapp.netlify.app/

**Backend API Base URL:**

https://backend-projectexpense.onrender.com

This deployment setup separates frontend hosting from backend processing and database operations.

*Note: The root backend URL is the server's base address; individual API endpoints are accessed by appending their respective routes.*

---

## 🔮 Future Enhancements

Finansio's backend can be extended with several improvements:

- Advanced financial analytics APIs.
- Monthly and yearly expense report generation.
- Automated budget notifications.
- EMI payment reminders.
- Enhanced recurring payment scheduling.
- Improved JWT session management and token invalidation.
- Centralized error-handling middleware.
- API rate limiting.
- Automated backend testing.
- Swagger API documentation.
- Database query optimization.
- Improved logging and monitoring.

---

## 👨‍💻 Author

### Srinivas Raghav .V

Finansio Backend is developed by **Srinivas Raghav .V** with an interest in backend engineering, REST API development, database management, and building practical full-stack applications.

This project represents an opportunity to explore server-side development, authentication, database integration, automation, and real-world application architecture.

My aim is to continuously learn, improve my development skills, and build meaningful technology solutions.

---

## 🤝 Contributions & Future Collaboration

I strongly believe that collaboration, shared knowledge, and creative ideas help transform good projects into great ones.

I warmly welcome developers, backend engineers, frontend developers, students, and technology enthusiasts who are interested in collaborating on Finansio.

Whether you are interested in improving backend architecture, optimizing database operations, developing new APIs, enhancing security, or introducing innovative financial features, your contributions are always welcome.

### 💡 Areas for Contribution

- Backend architecture improvements.
- REST API development and optimization.
- MongoDB schema and query optimization.
- Authentication and security enhancements.
- Recurring payment automation.
- Error handling and input validation.
- Performance improvements.
- API documentation and testing.
- New financial management features.

### 🚀 How to Contribute

1. Fork the repository.
2. Clone your forked repository.
3. Create a separate branch for your contribution.
4. Implement your improvements or new features.
5. Commit your changes with meaningful messages.
6. Push your branch to your fork.
7. Submit a Pull Request with a clear explanation.

I would be delighted to connect and collaborate with people who share a passion for technology, innovation, and building useful applications.

**Let's exchange ideas, learn together, and make Finansio better with every contribution!**

---

## 💜 A Final Note

Finansio is built with the vision of making personal finance management more organized, accessible, and efficient.

Behind every user-friendly application is a reliable backend that handles data, processes requests, and connects different features seamlessly.

This backend is the foundation that powers the Finansio experience.

Thank you for exploring the project!

If you find this project interesting, please consider giving the repository a ⭐.

Your feedback, suggestions, contributions, and collaboration are always appreciated.

---

### ⚙️ Finansio Backend — Powering Every Financial Goal.

**Build Reliable Systems. Manage Money Smarter. Create a Better Financial Future.**

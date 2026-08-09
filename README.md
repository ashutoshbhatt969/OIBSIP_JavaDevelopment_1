# 🏦 ATM Banking System

A Java-based ATM Banking System that simulates essential banking operations and includes a responsive web frontend built using HTML, CSS, and JavaScript. The project started as a Core Java application and is being progressively developed toward a complete Java Full-Stack Banking Application.

## 📖 Overview

The ATM Banking System allows users to log in using an account number and PIN and perform common banking operations such as checking balance, depositing money, withdrawing money, transferring funds, and viewing transaction history.

The project currently contains two parts:

- **Core Java ATM Application** – Console-based ATM system developed using Java and Object-Oriented Programming.
- **ATM Web Application** – Responsive web interface developed using HTML, CSS, and JavaScript.

The web application currently uses Browser Local Storage for temporary data persistence.

## ✨ Features

- 🔐 Account number and PIN login
- 💰 Balance inquiry
- 💵 Deposit money
- 💸 Withdraw money
- 🔄 Fund transfer
- 📜 Transaction history
- 💾 Local Storage data persistence
- 🪟 Interactive transaction modals
- 📱 Responsive web design
- ⚠️ Input validation
- 🧩 Modular Java architecture
- 🚪 Logout functionality

## 🛠️ Technologies Used

### Current Technologies

- Java
- Core Java
- Object-Oriented Programming (OOP)
- Java Collections Framework
- HTML5
- CSS3
- JavaScript
- Browser Local Storage
- IntelliJ IDEA
- VS Code
- Git
- GitHub

### Planned Technologies

- Spring Boot
- Spring MVC
- REST APIs
- Spring Data JPA
- Hibernate
- MySQL
- Spring Security
- JWT
- Docker
- AWS

## 📂 Project Structure

ATM_Interface/
│
├── src/
│   ├── atm/
│   │   └── ATM.java
│   ├── bank/
│   │   └── Bank.java
│   ├── model/
│   │   ├── Account.java
│   │   └── Transaction.java
│   ├── utils/
│   │   └── InputUtil.java
│   └── Main.java
│
├── ATM_Website/
│   ├── index.html
│   ├── dashboard.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── script.js
│       └── dashboard.js
│
├── README.md
└── .gitignore

## 🚀 How to Run

### 💻 Run the Core Java ATM Application

1. Clone the repository.

2. Open the project in IntelliJ IDEA or VS Code.

3. Make sure Java is installed and configured.

4. Open the `src` folder.

5. Compile the Java source files.

6. Run `Main.java`.

7. Follow the instructions displayed in the console.

### 🌐 Run the ATM Web Application

1. Open the `ATM_Website` folder.

2. Open `index.html` in a web browser.

3. For development, open the project in VS Code.

4. Install the **Live Server** extension if it is not already installed.

5. Right-click `index.html`.

6. Select **Open with Live Server**.

7. The ATM login page will open in your browser.

### 🔐 Demo Login

Account Number: `123456789`

PIN: `1234`

> Note: The current web application is a frontend demonstration. Authentication and banking data will later be handled securely through the Spring Boot backend.

## 💾 Data Storage

The current web application uses **Browser Local Storage** to maintain:

- Account balance
- Logged-in account
- Transaction history

This allows frontend data to remain available after refreshing the browser.

Local Storage is currently used for learning and frontend demonstration purposes. It will later be replaced with a MySQL database through the Spring Boot backend.

## 📚 Concepts Demonstrated

### Core Java

- Classes and Objects
- Encapsulation
- Constructors
- Packages
- Method Overloading
- Exception Handling
- Java Collections Framework
- Modular Programming
- User Input Handling
- Object-Oriented Programming

### Web Development

- HTML5
- CSS3
- Responsive Web Design
- JavaScript
- DOM Manipulation
- Event Handling
- Form Validation
- Local Storage
- Dynamic Transaction Tables
- Modal Interfaces

## 🎯 Learning Outcomes

This project helps strengthen understanding of:

- Core Java Programming
- Object-Oriented Programming
- Real-world application design
- Frontend web development
- JavaScript programming
- Responsive UI development
- Data handling
- Clean code practices
- Git and GitHub workflow
- Full-stack application development

## 🏗️ Planned Architecture

The project will gradually evolve into a full-stack application:

ATM Website
HTML + CSS + JavaScript
        ↓
     REST API
        ↓
   Spring Boot
        ↓
 Service Layer
        ↓
JPA / Hibernate
        ↓
     MySQL
        ↓
Spring Security + JWT

## 🔮 Future Improvements

- Spring Boot backend
- RESTful APIs
- MySQL database integration
- Spring Data JPA
- Hibernate
- Secure authentication
- Spring Security
- JWT-based authentication
- Persistent account management
- Real transaction processing
- PIN/password encryption
- Global exception handling
- Input validation
- JUnit testing
- Postman API testing
- Docker containerization
- AWS deployment

## 🎯 Project Goal

The ultimate goal of this project is to transform a basic Core Java ATM application into a complete **Java Full-Stack Banking Application**.

Development path:

Core Java
   ↓
HTML + CSS + JavaScript
   ↓
Spring Boot
   ↓
REST APIs
   ↓
JPA / Hibernate
   ↓
MySQL
   ↓
Spring Security + JWT
   ↓
Docker / AWS
   ↓
Full-Stack ATM Banking System

## 👨‍💻 Author

**Ashutosh Bhatt**

B.Tech – Computer Science & Engineering

GitHub: https://github.com/ashutoshbhatt969

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub.
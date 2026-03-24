# 🧪 Banco API Tests (Bank API Tests)

## 📌 Project Overview
This project is an automated API testing suite for the **Banco API**, developed by Júlio de Lima.

It validates some REST endpoints using modern JavaScript tools.

- 🔗 API under test: https://github.com/juliodelimas/banco-api  
- 🔗 Test project: https://github.com/aimeeas/banco-api-tests  

---

## 🎯 Objective
The purpose of this project is to:

- Automate REST API testing  
- Validate endpoint responses and behaviors  
- Ensure API stability with repeatable tests  
- Generate clear and detailed test reports  

---

## 🛠️ Tech Stack

This project uses:

- **Node.js (JavaScript runtime)**  
- **Mocha** – Test framework  
- **Chai** – Assertion library  
- **Supertest** – HTTP testing  
- **Mochawesome** – HTML report generator  
- **dotenv** – Environment variable management  

---

## 📁 Project Structure
```
banco-api-tests/
│
├── test/ # Test files
├── mochawesome/ # Generated reports
├── node_modules/ # Dependencies
├── package.json # Project configuration
├── package-lock.json
└── .env # Environment variables (must be created)
```

---

## ⚙️ Environment Configuration

Before running the tests, create a `.env` file in the root directory.

### Example:
```
BASE_URL=http://localhost:3000
```

### Description:

- `BASE_URL`: Base URL where the Banco API is running

---

## ▶️ Running the Tests

### Install dependencies
```
npm install
```

### Run tests
```
npm test
```

---

## 📊 Test Reports

This project uses **Mochawesome** to generate HTML reports.

After running the tests, navigate to the mochawesome-report folder, locate the mochawesome.html file, right-click on it, select "Copy path", and paste it into your browser to view the test results.

---

## 🔗 Documentation Links

- Mocha → https://mochajs.org/  
- Chai → https://www.chaijs.com/  
- Supertest → https://github.com/ladjs/supertest  
- Mochawesome → https://github.com/adamgruber/mochawesome  
- dotenv → https://github.com/motdotla/dotenv  

---

## 📌 Notes

- Make sure the Banco API is running before executing the tests  
- Update `BASE_URL` if needed (local, staging, etc.)  
- The `mochawesome` folder is generated automatically  

---

## 👨‍💻 Author

Project created for API testing practice and automation learning.

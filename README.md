
# Practice Test Automation Website

A Node.js website with two practice test pages for automation testing.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run the server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Pages

### Test Login (/login)
- Practice page for login automation testing
- Valid credentials: username: `student`, password: `Password123`
- Tests positive and negative login scenarios

### Test Exceptions (/exceptions)
- Practice page for handling Selenium exceptions
- Simulates common exceptions like NoSuchElementException, ElementNotInteractableException, etc.
- Includes delayed elements and disabled inputs for testing

## Project Structure

```
project/
├── server.js
├── package.json
├── views/
│   ├── login.ejs
│   ├── logged-in-successfully.ejs
│   └── exceptions.ejs
└── README.md
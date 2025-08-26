# CraftConnect: Artisans Marketplace

> Connecting Indian Crafts to the Global Market

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-0.1.0-green.svg)

## Project Overview

CraftConnect is a digital marketplace designed to connect Indian artisans with global consumers, providing a platform for traditional craftspeople to showcase and sell their authentic handcrafted products. Our mission is to preserve cultural heritage, support local artisans, and make traditional crafts accessible worldwide.

## Tech Stack

### Frontend
- React.js
- TailwindCSS
- Vite
- React Router
- Axios

### Backend
- Flask (Python)
- MongoDB
- JWT Authentication
- Google OAuth

## Features

- 🔐 Secure authentication with Google OAuth
- 👤 User profile management
- 🧑‍🎨 Artisan-specific features
- 🌐 Marketplace functionality
- 📱 Responsive design

## Project Structure    

craftconnect/
│
├── backend/                      # Flask API
│   ├── app/
│   │   ├── controllers/          # Business logic
│   │   │   ├── auth_controller.py
│   │   │   ├── product_controller.py
│   │   │   └── user_controller.py
│   │   │
│   │   ├── routes/               # API endpoints
│   │   │   ├── auth_routes.py
│   │   │   ├── product_routes.py
│   │   │   └── user_routes.py
│   │   │
│   │   ├── utils/                # Helper functions
│   │   │   ├── auth_utils.py
│   │   │   ├── file_utils.py
│   │   │   └── validation_utils.py
│   │   │
│   │   ├── __init__.py           # App initialization
│   │   └── config.py             # Configuration
│   │
│   ├── myenv/                    # Virtual environment
│   ├── run.py                    # Entry point
│   ├── .env                      # Environment variables
│   └── requirements.txt          # Python dependencies
│
├── frontend/                     # React frontend
│   ├── public/                   # Static files
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── assets/
│   │
│   ├── src/
│   │   ├── components/           # UI components
│   │   │   ├── common/           # Shared components
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   │
│   │   │   ├── auth/             # Authentication components
│   │   │   │   ├── GoogleAuthButton.jsx
│   │   │   │   └── LoginForm.jsx
│   │   │   │
│   │   │   └── product/          # Product-related components
│   │   │       ├── ProductCard.jsx
│   │   │       └── ProductForm.jsx
│   │   │
│   │   ├── context/              # React context
│   │   │   ├── authContext.jsx
│   │   │   └── cartContext.jsx
│   │   │
│   │   ├── pages/                # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── ProductPage.jsx
│   │   │   └── HomePage.jsx
│   │   │
│   │   ├── services/             # API services
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   └── userService.js
│   │   │
│   │   ├── styles/               # CSS files
│   │   │   ├── index.css
│   │   │   └── tailwind.css
│   │   │
│   │   ├── App.jsx               # Main component
│   │   └── main.jsx              # Entry point
│   │
│   ├── .env                      # Environment variables
│   ├── vite.config.js            # Vite configuration
│   ├── tailwind.config.js        # Tailwind configuration
│   ├── package.json              # JavaScript dependencies
│   └── package-lock.json
│
├── .gitignore                    # Git ignore file
├── LICENSE                       # License file
└── README.md                     # Project documentation



git clone https://github.com/Dhruv27005/craftconnect.git
cd craftconnect/backend

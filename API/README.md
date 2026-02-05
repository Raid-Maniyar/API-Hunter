# 🛒 **Product Management System — React + Redux (CRUD)**

## 📌 **Project Overview**

This project is a **React-based Product Management System** that allows users to perform **CRUD (Create, Read, Update, Delete) operations** using **Redux for state management**. The application follows a clean, modular structure with a modern UI design and professional styling.

### ✅ **Key Features**

* Add new products using a form
* Display only user-added products (No default API data shown)
* Delete products from the list
* Centralized state management using **Redux Toolkit**
* Clean, modern, and professional UI with glassmorphism effects
* Fully responsive layout
* Well-structured folder architecture

---

## 🛠️ **Technologies Used**

| Technology        | Purpose                     |
| ----------------- | --------------------------- |
| React.js          | Frontend UI                 |
| Redux Toolkit     | State Management            |
| React-Redux       | Connecting React with Redux |
| JavaScript (ES6+) | Logic & Functionality       |
| CSS3              | Styling & Animations        |
| Vite              | Fast development build tool |

---

## 📁 **Project Folder Structure**

```
📦 API
 ├── 📁 node_modules
 ├── 📁 public
 │   └── index.html
 │
 ├── 📁 Screenshots
 │   └── 1.png
 │
 ├── 📁 src
 │   ├── 📁 assets
 │   │   └── 📁 styles
 │   │       └── variables.css
 │
 │   ├── 📁 components
 │   │   ├── 📁 Loader
 │   │   │   ├── Loader.jsx
 │   │   │   └── Loader.css
 │   │   │
 │   │   ├── 📁 Navbar
 │   │   │   ├── Navbar.jsx
 │   │   │   └── Navbar.css
 │   │   │
 │   │   ├── 📁 ProductCard
 │   │   │   ├── ProductCard.jsx
 │   │   │   └── ProductCard.css
 │   │   │
 │   │   └── 📁 ProductForm
 │   │       ├── ProductForm.jsx
 │   │       └── ProductForm.css
 │
 │   ├── 📁 pages
 │   │   ├── Home.jsx
 │   │   └── Home.css
 │
 │   ├── 📁 redux
 │   │   ├── store.js
 │   │   └── productSlice.js
 │
 │   ├── 📁 services
 │   │   └── productApi.js
 │
 │   ├── App.jsx
 │   ├── App.css
 │   ├── main.jsx
 │   └── index.css
 │
 ├── .gitignore
 ├── eslint.config.js
 ├── package.json
 ├── package-lock.json
 ├── vite.config.js
 └── README.md
```

---

## 🔄 **How Redux Works in This Project**

### 📌 Flow of Data

```
User adds product →
Redux action is dispatched →
State is updated in Redux store →
UI automatically re-renders →
New product appears on screen
```

### Redux Store (`store.js`)

* Stores all product data centrally
* Makes data accessible across components

### Redux Slice (`productSlice.js`)

Handles:

* Adding products
* Updating product list
* Deleting products

---

## 🎨 **UI Design & Styling**

The UI uses:

* Dark modern theme
* Glassmorphism effect
* Soft box shadows
* Smooth hover animations
* Responsive grid layout

---

## 📸 **Screenshots**

### ✅ Home Page — Empty State (Before Adding Product)

![Home Page](./Screenshots/1.png)

---

## 📌 **Expected Behavior**

* On page load → **No products shown**
* After adding product → Only your added products appear
* Delete button removes product instantly from UI

---

## 👨‍💻 **Developed By**

**Your Name**
Raid Maniyar

---

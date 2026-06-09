# 🛒 Shopping Forms React Lab

## 📌 Overview
This is a React shopping list application built to practice controlled components, forms, state management, and filtering. Users can search items, filter by category, and add new items dynamically.

---

## 🚀 Features

### 🔍 Live Search
Typing in the search bar filters items instantly using controlled input and React state.

### 📂 Category Filter
A dropdown allows filtering items by category such as Produce, Dairy, or Bakery. Works together with search.

### ➕ Add New Item
A controlled form allows users to:
- Enter item name
- Select category
- Add item to the list
- Reset the form after submission

---

## 🧩 Component Structure

App
├── Filter
├── ItemList
│   └── Item
└── ItemForm

---

## 🛠️ Technologies Used
- React (Functional Components)
- React Hooks (useState)
- JavaScript (ES6+)
- Vite

---

## ⚙️ How It Works

Search input updates state on every keystroke and filters items dynamically.  
Category dropdown filters items based on selected type.  
Form inputs are controlled and update state before adding a new item to the list.

---

## 📂 Setup Instructions

npm install  
npm run dev  

---

## 📁 Folder Structure

src/
├── App.jsx
├── App.css
├── index.css
├── main.jsx
├── Filter.jsx
├── Item.jsx
├── ItemList.jsx
├── ItemForm.jsx
└── assets/

---

## 📚 Learning Objectives
- Controlled components in React
- Handling form inputs and events
- Using useState for dynamic updates
- Filtering arrays in React
- Component-based architecture

---

## 👨‍💻 Author
React Forms Lab Project

---

## 📜 License
For educational purposes only
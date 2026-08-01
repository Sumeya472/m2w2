# Question 20 – Product Inventory

## 📖 Overview

This project is a JavaScript solution for **Question 20 – Product Inventory**. It demonstrates how to manage a small shop's inventory using arrays, objects, and common JavaScript array methods.

## ✨ Features

- Create an inventory array of product objects
- Check product stock status using a regular function
- Format product information using an arrow function and object destructuring
- Display products using `.map()` and a `for...of` loop
- Find items that need restocking with `.filter()`
- Calculate the total number of units with `.reduce()`
- Find the first out-of-stock item using `.find()`
- Check if all products are in stock using `.every()`
- Find the lowest stock level using `Math.min()`
- Use optional chaining (`?.`) and nullish coalescing (`??`)

## 🛠️ Technologies Used

- JavaScript (ES6+)
- Node.js

## 📂 Project Structure

```
product-inventory/
│── productInventory.js
└── README.md
```

## ▶️ How to Run

1. Make sure Node.js is installed.
2. Open the project folder in your terminal.
3. Run the program:

```bash
node productInventory.js
```

## 📋 Expected Output

```text
PEN: 40 in stock — OK
NOTEBOOK: 5 in stock — LOW
ERASER: 0 in stock — OUT
RULER: 25 in stock — OK
Items to restock: notebook, eraser
Total units: 70
First out of stock: eraser
Everything in stock: false
Lowest stock level: 0
```

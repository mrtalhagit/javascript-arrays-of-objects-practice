
// JavaScript Practice
// Topic: Arrays of Objects, Functions, and Array Methods

let products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 85000,
        stock: 5
    },
    {
        id: 2,
        name: "Mobile",
        category: "Electronics",
        price: 55000,
        stock: 10
    },
    {
        id: 3,
        name: "Keyboard",
        category: "Accessories",
        price: 2500,
        stock: 0
    },
    {
        id: 4,
        name: "Mouse",
        category: "Accessories",
        price: 1500,
        stock: 15
    },
    {
        id: 5,
        name: "Monitor",
        category: "Electronics",
        price: 30000,
        stock: 3
    }
];


// Question 1: Get the names of all products using map()

function getProductNames(products) {
    return products.map((product) => {
        return product.name;
    });
}

console.log("Product Names:", getProductNames(products));


// Question 2: Find products that cost more than 10000 using filter()

function getExpensiveProducts(products) {
    return products.filter((product) => {
        return product.price > 10000;
    });
}

console.log("Expensive Products:", getExpensiveProducts(products));


// Question 3: Find a product using its ID with find()

function getProductById(products, id) {
    return products.find((product) => {
        return product.id === id;
    });
}

console.log("Product:", getProductById(products, 3));


// Question 4: Calculate the total value of all products in stock using reduce()

function getTotalStockValue(products) {
    return products.reduce((total, product) => {
        return total + (product.price * product.stock);
    }, 0);
}

console.log("Total Stock Value:", getTotalStockValue(products));


// Question 5: Get all products that are out of stock

function getOutOfStockProducts(products) {
    return products.filter((product) => {
        return product.stock === 0;
    });
}

console.log("Out of Stock:", getOutOfStockProducts(products));


// Question 6: Find the most expensive product using reduce()

function getMostExpensiveProduct(products) {
    return products.reduce((expensive, product) => {
        return product.price > expensive.price ? product : expensive;
    });
}

console.log("Most Expensive Product:", getMostExpensiveProduct(products));

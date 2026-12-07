
let products = [
    { id: 1, name: "Laptop", price: 85000, rating: 4.5, stock: 5 },
    { id: 2, name: "Mouse", price: 1500, rating: 4.2, stock: 20 },
    { id: 3, name: "Keyboard", price: 3500, rating: 4.8, stock: 10 },
    { id: 4, name: "Monitor", price: 25000, rating: 4.1, stock: 3 },
    { id: 5, name: "Headphones", price: 5000, rating: 4.7, stock: 15 },
    { id: 6, name: "USB Cable", price: 500, rating: 3.9, stock: 50 }
];



// 1. Get all product names using map().

let productNames = products.map((product) => {
    return product.name;
});

console.log("Product Names:", productNames);


// 2. Find products costing more than 5000.

let expensiveProducts = products.filter((product) => {
    return product.price > 5000;
});

console.log("Expensive Products:", expensiveProducts);


// 3. Find product with ID 4.

let selectedProduct = products.find((product) => {
    return product.id === 4;
});

console.log("Selected Product:", selectedProduct);


// 4. Calculate total price using reduce().

let totalPrice = products.reduce((total, product) => {
    return total + product.price;
}, 0);

console.log("Total Price:", totalPrice);


// 5. Calculate average rating using reduce().

let totalRating = products.reduce((total, product) => {
    return total + product.rating;
}, 0);

let averageRating = totalRating / products.length;

console.log("Average Rating:", averageRating);


// 6. Sort products by highest price.

let sortedProducts = [...products].sort((a, b) => {
    return b.price - a.price;
});

console.log("Sorted Products:", sortedProducts);


// 7. Get first three products using slice().

let firstThree = products.slice(0, 3);

console.log("First Three Products:", firstThree);


// 8. Find products with stock less than 10.

let lowStock = products.filter((product) => {
    return product.stock < 10;
});

console.log("Low Stock Products:", lowStock);


// 9. Increase every product's price by 10%.

let updatedProducts = products.map((product) => {
    return {
        ...product,
        price: product.price * 1.10
    };
});

console.log("Updated Products:", updatedProducts);

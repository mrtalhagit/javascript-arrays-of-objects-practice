
// JavaScript Practice
// Topic: Objects, Arrays, Functions, and Array Methods

let employees = [
    { id: 1, name: "Ali", age: 25, salary: 50000, department: "IT" },
    { id: 2, name: "Sara", age: 28, salary: 75000, department: "HR" },
    { id: 3, name: "Ahmed", age: 22, salary: 40000, department: "IT" },
    { id: 4, name: "Ayesha", age: 30, salary: 90000, department: "Finance" },
    { id: 5, name: "Bilal", age: 26, salary: 60000, department: "HR" }
];


// Question 1: Get the names of all employees using map()

function getEmployeeNames(employees) {
    return employees.map((employee) => {
        return employee.name;
    });
}

console.log("Employee Names:", getEmployeeNames(employees));


// Question 2: Find employees whose salary is greater than 50000

function getHighSalaryEmployees(employees) {
    return employees.filter((employee) => {
        return employee.salary > 50000;
    });
}

console.log("High Salary Employees:", getHighSalaryEmployees(employees));


// Question 3: Find an employee using their ID

function getEmployeeById(employees, id) {
    return employees.find((employee) => {
        return employee.id === id;
    });
}

console.log("Employee:", getEmployeeById(employees, 3));


// Question 4: Calculate the total salary using reduce()

function getTotalSalary(employees) {
    return employees.reduce((total, employee) => {
        return total + employee.salary;
    }, 0);
}

console.log("Total Salary:", getTotalSalary(employees));


// Question 5: Find all employees in the IT department

function getITEmployees(employees) {
    return employees.filter((employee) => {
        return employee.department === "IT";
    });
}

console.log("IT Employees:", getITEmployees(employees));


// Question 6: Find the employee with the highest salary using reduce()

function getHighestPaidEmployee(employees) {
    return employees.reduce((highest, employee) => {
        return employee.salary > highest.salary ? employee : highest;
    });
}

console.log("Highest Paid Employee:", getHighestPaidEmployee(employees));
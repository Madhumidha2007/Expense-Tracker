const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.json());
app.use(express.static("public"));

let expenses = [];

// Add Expense
app.post("/addExpense", (req, res) => {
    const expense = req.body;
    expenses.push(expense);
    res.json({ message: "Expense Added" });
});

// Get Expenses
app.get("/expenses", (req, res) => {
    res.json(expenses);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
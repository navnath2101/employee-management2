
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Home page
app.get("/", (req, res) => {
    res.send("Employee Management Application is Running!");
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        application: "Employee Management",
        message: "Application is healthy"
    });
});

// Employee API
app.get("/api/employees", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Rahul",
            department: "IT"
        },
        {
            id: 2,
            name: "Amit",
            department: "HR"
        }
    ]);
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Employee application running on port ${PORT}`);
});

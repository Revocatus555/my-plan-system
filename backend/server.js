const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});

const db = require("./database");

// ROUTES
const authRoutes = require("./routes/authRoutes");
const planRoutes = require("./routes/planRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// TEST SERVER
app.get("/test-server", (req, res) => {
    res.json({
        message: "SERVER INAFANYA KAZI"
    });
});

// API ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/employees", employeeRoutes);

// FRONTEND
app.use(express.static(
    path.resolve(__dirname, "../frontend")
));

// UKURASA WA MWANZO
app.get("/", (req, res) => {
    res.sendFile(
        path.resolve(__dirname, "../frontend/index.html")
    );
});

// DASHBOARD
app.get("/dashboard", (req, res) => {
    res.sendFile(
        path.resolve(__dirname, "../frontend/dashboard.html")
    );
});

// KUANZISHA SERVER
async function startServer() {
    try {
        await db.query("SELECT 1");

        console.log("Database imeunganishwa vizuri!");

        app.listen(PORT, () => {
            console.log(`Server inaendesha port ${PORT}`);
        });

    } catch (error) {
        console.error(
            "Database connection failed:",
            error.message
        );
    }
}

startServer();
const express = require("express");
const router = express.Router();
console.log("EMPLOYEE ROUTES ZIMEPAKULIWA");
const {
    
    createEmployee,
    getEmployees
} = require("../controllers/employeeController");

const {
    verifyToken,
    checkRole
} = require("../middleware/authMiddleware");

// KUSIMAMIA WAFANYAKAZI

// Kusajili mfanyakazi - Super Admin pekee
router.post(
    "/",
    verifyToken,
    checkRole("super_admin"),
    createEmployee
);

// Kuonyesha wafanyakazi - Super Admin pekee
router.get(
    "/",
    verifyToken,
    checkRole("super_admin"),
    getEmployees
);

module.exports = router;
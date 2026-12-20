const db = require("../database");
const bcrypt = require("bcryptjs");

const allowedRoles = [
    "administrator",
    "manager",
    "accountant",
    "employee"
];

// KUSAJILI MFANYAKAZI
exports.createEmployee = async (req, res) => {
    try {
        const { full_name, email, password, role } = req.body;

        if (!full_name || !email || !password || !role) {
            return res.status(400).json({
                message: "Jaza taarifa zote"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password iwe na herufi angalau 8"
            });
        }

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: "Nafasi uliyochagua si sahihi"
            });
        }

        const [existing] = await db.execute(
            "SELECT id FROM users WHERE email = ?",
            [email]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                message: "Email hii tayari imesajiliwa"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.execute(
            `INSERT INTO users
            (full_name, email, password, role)
            VALUES (?, ?, ?, ?)`,
            [full_name, email, hashedPassword, role]
        );

        return res.status(201).json({
            message: "Mfanyakazi amesajiliwa kikamilifu"
        });

    } catch (error) {
        console.error("Create employee error:", error);

        return res.status(500).json({
            message: "Imeshindikana kusajili mfanyakazi"
        });
    }
};


// KUONYESHA WAFANYAKAZI
exports.getEmployees = async (req, res) => {
    try {
        const [employees] = await db.execute(
            `SELECT id, full_name, email, role, created_at
             FROM users
             WHERE role != 'super_admin'
             ORDER BY id DESC`
        );

        return res.status(200).json(employees);

    } catch (error) {
        console.error("Get employees error:", error);

        return res.status(500).json({
            message: "Imeshindikana kupata wafanyakazi"
        });
    }
};
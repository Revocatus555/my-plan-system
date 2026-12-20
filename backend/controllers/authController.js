const db = require("../database");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER - Kusajili mtumiaji
exports.register = async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: "Jaza taarifa zote"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password iwe na herufi angalau 8"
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
            (full_name, email, password)
            VALUES (?, ?, ?)`,
            [full_name, email, hashedPassword]
        );

        return res.status(201).json({
            message: "Usajili umefanikiwa"
        });

    } catch (error) {
        console.error("Register error:", error);

        return res.status(500).json({
            message: "Kuna tatizo kwenye usajili"
        });
    }
};


// LOGIN - Kuingia kwenye mfumo
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Weka email na password"
            });
        }

        const [users] = await db.execute(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                message: "Email au password si sahihi"
            });
        }

        const user = users[0];

        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Email au password si sahihi"
            });
        }

        // Tengeneza token yenye taarifa za mtumiaji na mamlaka yake
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        return res.status(200).json({
            message: "Umeingia kwenye mfumo",

            token,

            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Kuna tatizo kwenye login"
        });
    }
};
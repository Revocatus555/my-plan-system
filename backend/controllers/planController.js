const db = require("../database");

// 1. Kuongeza mpango mpya
exports.createPlan = async (req, res) => {
    try {
        const {
            title,
            description,
            start_date,
            end_date,
            status
        } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Jina la mpango linahitajika"
            });
        }

        const [result] = await db.execute(
            `INSERT INTO plans
            (title, description, start_date, end_date, status)
            VALUES (?, ?, ?, ?, ?)`,
            [
                title,
                description || null,
                start_date || null,
                end_date || null,
                status || "pending"
            ]
        );

        res.status(201).json({
            message: "Mpango umehifadhiwa",
            id: result.insertId
        });

    } catch (error) {
        console.error("Create plan:", error.message);
        res.status(500).json({
            message: "Imeshindikana kuhifadhi mpango"
        });
    }
};


// 2. Kuonyesha mipango yote
exports.getPlans = async (req, res) => {
    try {
        const [plans] = await db.execute(
            "SELECT * FROM plans ORDER BY id DESC"
        );

        res.status(200).json(plans);

    } catch (error) {
        console.error("Get plans:", error.message);
        res.status(500).json({
            message: "Imeshindikana kupata mipango"
        });
    }
};


// 3. Kuonyesha mpango mmoja
exports.getPlanById = async (req, res) => {
    try {
        const [plans] = await db.execute(
            "SELECT * FROM plans WHERE id = ?",
            [req.params.id]
        );

        if (plans.length === 0) {
            return res.status(404).json({
                message: "Mpango haujapatikana"
            });
        }

        res.status(200).json(plans[0]);

    } catch (error) {
        console.error("Get plan:", error.message);
        res.status(500).json({
            message: "Imeshindikana kupata mpango"
        });
    }
};


// 4. Kubadilisha mpango
exports.updatePlan = async (req, res) => {
    try {
        const {
            title,
            description,
            start_date,
            end_date,
            status
        } = req.body;

        if (!title) {
            return res.status(400).json({
                message: "Jina la mpango linahitajika"
            });
        }

        const [result] = await db.execute(
            `UPDATE plans
            SET title = ?,
                description = ?,
                start_date = ?,
                end_date = ?,
                status = ?
            WHERE id = ?`,
            [
                title,
                description || null,
                start_date || null,
                end_date || null,
                status || "pending",
                req.params.id
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Mpango haujapatikana"
            });
        }

        res.status(200).json({
            message: "Mpango umebadilishwa"
        });

    } catch (error) {
        console.error("Update plan:", error.message);
        res.status(500).json({
            message: "Imeshindikana kubadilisha mpango"
        });
    }
};


// 5. Kufuta mpango
exports.deletePlan = async (req, res) => {
    try {
        const [result] = await db.execute(
            "DELETE FROM plans WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Mpango haujapatikana"
            });
        }

        res.status(200).json({
            message: "Mpango umefutwa"
        });

    } catch (error) {
        console.error("Delete plan:", error.message);
        res.status(500).json({
            message: "Imeshindikana kufuta mpango"
        });
    }
};
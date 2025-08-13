import express from "express";

const router = express.Router();

const propertyRoutes = (pool) => {
    // Middleware to verify JWT
    const authenticate = (req, res, next) => {
        try {
            // Extract token
            const token = req.header("Authorization")?.replace("Bearer ", "");

            if (!token) {
                return res
                    .status(401)
                    .json({ message: "No token, authorization denied" });
            }

            // Verify token
            const jwt = require("jsonwebtoken");
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET || "propitiousSecretKey"
            );

            // Add user to request
            req.user = { id: decoded.id };
            next();
        } catch (err) {
            console.error("Auth error:", err);
            res.status(401).json({ message: "Token is not valid" });
        }
    };

    // Get all properties
    router.get("/", async (req, res) => {
        try {
            const result = await pool.query("SELECT * FROM properties");
            res.json(result.rows);
        } catch (err) {
            console.error("Error fetching properties:", err);
            res.status(500).json({ message: "Server error" });
        }
    });

    // Get properties pending verification
    router.get("/verification/pending", authenticate, async (req, res) => {
        try {
            // Check if the user is an admin (you may need to implement this check)
            // For now, we'll just proceed with the request

            const result = await pool.query(
                "SELECT * FROM properties ORDER BY created_at DESC"
            );

            res.json(result.rows);
        } catch (err) {
            console.error("Error fetching properties for verification:", err);
            res.status(500).json({ message: "Server error" });
        }
    });

    // Update property verification status
    router.patch("/:id/verification-status", authenticate, async (req, res) => {
        try {
            const { id } = req.params;
            const { status, notes } = req.body;

            // Update the property verification status
            const updateQuery = `
        UPDATE properties
        SET verification_status = $1,
            verification_notes = $2,
            updated_at = NOW()
        WHERE id = $3
        RETURNING *
      `;

            const result = await pool.query(updateQuery, [status, notes, id]);

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Property not found" });
            }

            // If the status is 'approved', update the listing status
            if (status === "approved") {
                await pool.query(
                    "UPDATE properties SET listed = true WHERE id = $1",
                    [id]
                );

                // Fetch the updated property
                const updatedProperty = await pool.query(
                    "SELECT * FROM properties WHERE id = $1",
                    [id]
                );

                return res.json(updatedProperty.rows[0]);
            }

            res.json(result.rows[0]);
        } catch (err) {
            console.error("Error updating property verification status:", err);
            res.status(500).json({ message: "Server error" });
        }
    });

    // Get user profile
    router.get("/", authenticate, async (req, res) => {
        try {
            const result = await pool.query(
                "SELECT * FROM profiles WHERE id = $1",
                [req.user.id]
            );

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Profile not found" });
            }

            res.json(result.rows[0]);
        } catch (err) {
            console.error("Error fetching profile:", err);
            res.status(500).json({ message: "Server error" });
        }
    });

    // Update user profile
    router.patch("/", authenticate, async (req, res) => {
        try {
            const { full_name, avatar_url, phone_number } = req.body;

            // Update profile
            const query = `
        UPDATE profiles
        SET full_name = COALESCE($1, full_name),
            avatar_url = COALESCE($2, avatar_url),
            phone_number = COALESCE($3, phone_number),
            updated_at = NOW()
        WHERE id = $4
        RETURNING *
      `;

            const result = await pool.query(query, [
                full_name,
                avatar_url,
                phone_number,
                req.user.id,
            ]);

            if (result.rows.length === 0) {
                return res.status(404).json({ message: "Profile not found" });
            }

            res.json(result.rows[0]);
        } catch (err) {
            console.error("Error updating profile:", err);
            res.status(500).json({ message: "Server error" });
        }
    });

    return router;
};

export default propertyRoutes;

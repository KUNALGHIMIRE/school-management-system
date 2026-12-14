
const express = require("express");
const cors = require("cors");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Check environment variables
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
    console.error("Supabase environment variables are missing!");
    process.exit(1);
}

// Supabase connection
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
);

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Test API
app.get("/api/school", (req, res) => {
    res.json({
        name: "Bright Future School",
        message: "School API is working!"
    });
});

// Contact form API
app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body || {};

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof subject !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !subject.trim() ||
        !message.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: "Please fill all fields."
        });
    }

    try {
        console.log("Saving contact message to Supabase...");

        const { error } = await supabase
            .from("contact_messages")
            .insert([{
                name: name.trim(),
                email: email.trim(),
                subject: subject.trim(),
                message: message.trim()
            }]);

        if (error) {
            console.error("Supabase error:", error.message);

            return res.status(500).json({
                success: false,
                message: "Could not save your message. Please try again."
            });
        }

        console.log("Contact message saved successfully!");

        return res.status(200).json({
            success: true,
            message: "Your message was saved successfully!"
        });

    } catch (error) {
        console.error("Server error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again."
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

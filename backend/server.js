const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Backend test
app.get("/api/school", (req, res) => {
    res.json({
        name: "Bright Future School",
        message: "School API is working!"
    });
});

// Contact form API
app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill all fields."
        });
    }

    console.log("\n===== NEW CONTACT MESSAGE =====");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Subject:", subject);
    console.log("Message:", message);
    console.log("================================\n");

    res.status(200).json({
        success: true,
        message: "Your message was received by the backend!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

// Simple CORS middleware to allow requests from file:// or other origins
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }
    next();
});

app.post("/contact", (req, res) => {

    const contact = {
        ...req.body,
        createdAt: new Date()
    };

    fs.appendFileSync(
        "contacts.txt",
        JSON.stringify(contact) + "\n"
    );

    res.json({
        success: true
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
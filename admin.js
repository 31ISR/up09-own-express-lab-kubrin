const express = require('express');
const auth = require("./middleware")
const admin = express.Router();
const db = require("./db")
const bcr = require("bcryptjs")
const SECRET = "dfgdgf"
const jwt = require("jsonwebtoken")
admin.get("/users", auth, (req, res) => {
    const admin = req.user.role
    try {
        if (admin === "admin") {
            const query = db.prepare("SELECT * FROM User").all()
            res.status(200).json(query);
        } else {
            res.status(403).json({ error: "Ты не админ" })
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Somethin went wrong" })
    }
})
admin.delete('/users/:id', auth, (req, res) => {
    try {
        const statid = req.params.id
        const stmt = db.prepare("SELECT * FROM User WHERE id = ?").get(statid)


        const deleteUser = db.prepare("DELETE FROM User WHERE id = ?").run(statid);
        res.status(200).json({ success: true });
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Somethin went wrong" })
    }
})

module.exports = admin
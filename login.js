const express = require('express');
const login = express.Router();
const db = require("./db")
const SECRET = "dfgdgf"
const jwt = require("jsonwebtoken")
const bcr = require("bcryptjs")

login.post("/login", (req,res)=>{

    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ error: "Не все данные записаны" })
        }
        const user = db.prepare("SELECT * FROM User WHERE email = ?").get(email)
        if (!user) return res.status(401).json({ error: "Такого юзера не существет" })
        const hashed = bcr.compareSync(password, user.password)
        if (!hashed) return res.status(401).json({ error: "Неверный пароль" })
        const { password: _, ...safeUser } = user
        const token = jwt.sign(safeUser, SECRET, { expiresIn: "24h" })
        return res.status(200).json({ success: true, token, role: user.role, error: null })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Somethin went wrong" })
    }
})
module.exports = login
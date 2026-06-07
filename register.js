const express = require('express');
const reg = express.Router();
const db = require("./db")
const SECRET = "dfgdgf"
const jwt = require("jsonwebtoken")
const jsr = require("bcryptjs")

reg.post("/register", (req,res)=>{

    const { email, username, password, role = "user"} = req.body


    try {
        if (!email || !username || !password)
            return res
                .status(400)
                .json({ error: "Не все данные заполнены" })
        const syncSalt = jsr.genSaltSync(10)
        const hash = jsr.hashSync(password, syncSalt)
        const query = db.prepare(`INSERT INTO User (username, email, password, role) VALUES (?, ?, ?, ?)`).run(username, email, hash, role)
        const NewUser = db.prepare("SELECT * FROM User WHERE id  = ?").get(query.lastInsertRowid)
        const { password: _, ...safeUser } = NewUser
        res.status(201).json(safeUser)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Somethin went wrong" })
    }
})
module.exports = reg
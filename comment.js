const express = require('express');
const auth = require("./middleware")
const db = require("./db")
const bcr = require("bcryptjs")
const SECRET = "dfgdgf"
const jwt = require("jsonwebtoken")
const comment = express.Router();

comment.post('/', auth, (req, res) => {
    try {
        const {text,PostsId} = req.body;
        const userId = req.user.id;

        const stmt = db.prepare(`INSERT INTO Comment(text,PostsId,UserId) VALUES(?,?,?)`).run(text, PostsId, userId);
        const newComment = db.prepare(`SELECT * FROM Comment WHERE id = ?`).get(stmt.lastInsertRowid)
        res.status(201).json(newComment);
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Somethin went wrong" })
    }
})
comment.get('/', auth, (req,res)=>{
    try {
        const userId = req.user.id;
        const stmt = db.prepare(`SELECT * FROM Comment WHERE UserId = ?`).all(userId);
        res.status(201).json(stmt);
    } catch (error) {
                console.error(error)
        res.status(500).json({ error: "Somethin went wrong" })
    }
})

comment.delete('/:id', auth, (req, res) => {
    try {
        const userId = req.user.id;
        const commentId = req.params.id
        const deleteUser = db.prepare("DELETE FROM Comment WHERE id = ? AND UserId = ?").run(commentId,userId);
        res.status(200).json({ success: true });
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: "Somethin went wrong" })
    }
})
comment.put('/:id', auth, (req, res) => {
    try {
        const { text } = req.body;
        const query = db.prepare(`UPDATE Comment SET text = COALESCE(?, text) WHERE id = ? AND UserId = ?`).run(text, req.params.id, req.user.id);
        const updatePost = db.prepare(`SELECT * FROM Comment WHERE id = ?`).get(req.params.id)
        res.json(updatePost);
    } catch (error) {
        res.status(500).json({ error: "Something went wrong" });
    }
})


module.exports = comment
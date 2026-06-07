const express = require("express")
const app = express()

app.use((req, res, next) => {

    res.header('Access-Control-Allow-Origin', '*');

    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');

    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    res.header('Access-Control-Allow-Credentials', 'true');


    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});
const SECRET = "dfgdgf"
const jwt = require("jsonwebtoken")
app.use(express.json())

const admin = require('./admin')
app.use('/api/admin', admin);

const reg = require('./register')
app.use('/api/auth', reg);

const login = require('./login')
app.use('/api/auth', login);

const posts = require("./posts");
app.use('/api/posts', posts)

const comment = require("./comment");
app.use('/api/comment', comment)

app.listen(3001)
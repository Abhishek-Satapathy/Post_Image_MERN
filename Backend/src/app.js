const express = require('express');
const cors = require("cors")

const app = express();

const postRouter = require('./Routes/post.route')
app.use(cors())
app.use(express.json())

app.use('/api/post',postRouter)

module.exports = app;
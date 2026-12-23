const express = require("express");

const app = express()

app.use(express.json())

/* require all the routes heare */
const authRouter = require("./routes/auth.routes")


/* using all the routes heare */
app.use("/api/auth", authRouter)

module.exports = app;
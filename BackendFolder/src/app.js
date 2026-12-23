const express = require("express");

const cookieParser = require("cookie-parser")

const app = express()

app.use(express.json())
app.use(cookieParser())

/* require all the routes heare */
const authRouter = require("./routes/auth.routes")


/* using all the routes heare */
app.use("/api/auth", authRouter)

module.exports = app;
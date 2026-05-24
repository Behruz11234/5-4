const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()

console.log(process.env.MONGO_URI)

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err))

app.listen(4001, () => {
    console.log("Server 4001 portda ishladi")
})
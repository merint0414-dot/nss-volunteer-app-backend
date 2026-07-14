const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://Merin:merin1234@ac-57kints-shard-00-00.1jikayo.mongodb.net:27017,ac-57kints-shard-00-01.1jikayo.mongodb.net:27017,ac-57kints-shard-00-02.1jikayo.mongodb.net:27017/nssdb?ssl=true&replicaSet=atlas-q39jjp-shard-0&authSource=admin&appName=Cluster0")
.then(() => {
    console.log("mongodb connected")
})
.catch((error) => {
    console.log(error)
})

const Volunteer = mongoose.model("Volunteers", new mongoose.Schema({

    volunteerId: String,
    fullName: String,
    email: String,
    phone: String,
    dateOfBirth: String,
    gender: String,
    bloodGroup: String,
    department: String,
    yearOfStudy: String,
    campName: String,
    address: String,
    hoursCompleted: String,
    unitNumber: String

}))

app.get("/test", (req, res) => {
    res.send("Hello")
})

app.post("/view-Volunteer", async (req, res) => {
    const Volunteers = await Volunteer.find()
    res.json(Volunteers)
})

app.post("/add-Volunteer", (req, res) => {
    Volunteer.create(req.body)
    res.json({
        "status": "success"
    })
})

app.listen(3000, () => {
    console.log("Server started")
})
require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")


connectToDB()
app.listen(3002,() => {
    console.log("Server running on port 3002")
})
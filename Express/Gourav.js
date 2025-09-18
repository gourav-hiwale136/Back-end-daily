import express from "express"
import dotenv from "dotenv"

dotenv.config()

let port = process.env.PORT
const app = express()

app.get("/", (req, res)=>{
     res.send("What's Up Hommies")
})

app.listen(port, ()=>{
    console.log(`server is running on http://localhost:${port}`);
    
})




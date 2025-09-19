import express from "express"
import dotenv from "dotenv"
import fs from "fs"


dotenv.config()

// create server
const app = express()
const port = process.env.PORT || 5555

// Middleware to parse data
app.use(express.json())

// functin for read db.json

const readDB =()=>{
    const data = fs.readFileSync("db.json", "utf-8")
    return  JSON.parse(data);


}

const writeDB = (data) => {
    fs.writeFileSync("db.json",JSON.stringify(data))
} 







// Routes

app.get("/books", (req, res)=>{
    let x = readDB()
    res.send(x)
})

app.post("/books",(req,res)=>{
    let data = readDB()
    let {title , author}= req.body
    let new_obj = {id:Math.floor(Math.random()*1000),title,author}
     data.books.push(new_obj)
     writeDB(data)
     res.send(data)
})

app.put("/books/:id", (req, res)=>{
    let data = readDB()
    let {title, author} = req.body
    let {id} = req.params
    let index = data.books.findIndex((el)=>el.id == id)
    data.books[index]={...data.books[index],title,  author} 
    writeDB(data)
    res.send(data)
})


app.delete("/books/:id", (req, res) =>{
    let data = readDB()
    let {id} = req.params
    let index = data.books.findIndex((el)=>el.id==id)
    data.books.splice(index, 1) 
    writeDB(data)
    res.send(data)

})

     
// start server

app.listen(port, ()=>{
    console.log(` Books Api is running on http://localhost:${port}`);
    
})
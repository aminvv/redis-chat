const express = require("express")
const http = require("http")
const redis = require("redis")
const socketIo = require("socket.io")


const app = express()
const redisClient = redis.createClient()
const server = http.createServer(app)
const io = socketIo(server, { corse: { origin: "*" } })
app.set("view engine", "ejs");



app.get("/",(req,res)=>{
    res.render("login")
})


app.get("/chat",(req,res)=>{
    const{username}=req.query
})



const PORT = 3000
server.listen(PORT, () => {
    console.log(`server run at ${PORT}  ::   http://localhost:3000`   );
})
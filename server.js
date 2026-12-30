require('dotenv').config()


const express=require('express')
const server=express()
require('./config/db')

const cors=require('cors')
const jobRoute=require('./routes/jobRoute')

server.use(cors())
server.use(express.json())
server.use(jobRoute)



server.get('/',(req,res)=>{

    res.send("Welcome to Job's Page")
})

server.listen(4000,()=>{

    console.log("Express server running on the port 4000");
    
})
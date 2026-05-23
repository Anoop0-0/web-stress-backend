require("dotenv").config();
const express=require("express");
const http=require("http");
const {Server}=require("socket.io")
const cors=require("cors")
const {startLoadTest}=require("./loadEngines");

const app=express();
app.use(cors());

const server =http.createServer(app);
const io=new Server(server,{
    cors:{origin:"*",methods:["GET","POST"]}
});

io.on("connection",(socket)=>{
    console.log("Client connected",socket.id);

    socket.on("start-test",async({url,users})=>{
        console.log(`starting test:${url} with ${users} users`);
        try{
            await startLoadTest(url,users,100,(metrics)=>{
                socket.emit("metrics",metrics);
            });
            socket.emit("test-complete");
        }catch(err){
            socket.emit("test-error",{message:err.message});
        }
    });
    socket.on("disconnect",()=>{
        console.log("Client disconnected",socket.id);
    });
});
const PORT=process.env.PORT||5000;
server.listen(PORT,()=>console.log(`server running on port ${PORT}`));


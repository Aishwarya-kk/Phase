const express=require("express")
const app=express();

let port=8080;

app.listen(port,()=>{
    console.log(`app is listening ${port}`)
});
app.use((req,res)=>{
    console.log(req);
    console.log("recived messagae");
    res.send("urs message is recived");
});
//  server create kana hai app.js main

const express = require("express");

const app = express() //server create hojata hai

app.use(express.json())

const notes = []

//first API made using GET basic test 
app.get("/",(req,res)=>{
    res.send("Done testing")
})
//second API made using POST to send data in the server /notes
app.post("/notes",(req,res)=>{
    notes.push(req.body)
    console.log(notes);
    res.send("note created")
})
//third API made using GET to show data of the server /notes
app.get("/notes",(req,res)=>{
    res.send(notes)
})
//fourth API made using delete to delete the data in the server /notes
app.delete("/notes/:index",(req,res)=>{
   delete notes[req.params.index]
   res.send("note Deleted successfully") 
})
//fifth API made using patch to update the description of the data in the server /notes
app.patch("/notes/:index",(req,res)=>{
    notes[ req.params.index ].description = req.body.description
    res.send("Note updated successfully")
})







module.exports = app
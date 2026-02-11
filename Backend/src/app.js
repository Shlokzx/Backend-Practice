const express = require("express");
const cors = require('cors')
const noteModel = require("./model/note.model");
const app = express();


app.use(express.json());
app.use(cors())

//post
app.post("/api/notes", async (req, res) => {
  const { title, description } = req.body;

  const note = await noteModel.create({
    title,
    description,
  });

  res.status(201).json({
    message: "note created successfully",
    note,
  });
});

//get
app.get("/api/notes", async (req, res) => {
  const note = await noteModel.find();
  //find always return an array and the data in the form of aob
  res.status(200).json({
    message: "notes fetched successfully",
    note
  });
});

//patch
app.patch('/api/notes/:id',async (req, res)=>{
    const id = req.params.id
    const {description} = req.body
    await noteModel.findByIdAndUpdate(id, {description})
    res.status(200).json({
        message:"note updated successfully"
    })
})

//delete
app.delete('/api/notes/:id', async (req, res)=>{
    const id = req.params.id
    await noteModel.findByIdAndDelete(id)
    res.status(200).json({
        message:'note deleted successfully'
    })
})

module.exports = app;

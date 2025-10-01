import  Note  from "../models/Notes.js"

export const createNote = async (req,res) => {
  try{
    const {title,content} = req.body;
    const newnote = new Note({title,content});
    await newnote.save();
    res.status(201).json({message:"Note created successfully"});
  }catch(error){
    console.error("Error create notes",error);
    res.status(500).json({message:"Server error"});
  }
}

export const getAllNotes = async (req,res) => {
  try{
    const notes = await Note.find();
    res.status(201).json(notes);
  }catch(error){
    console.error("Error fetching notes",error);
    res.status(500).json({message:"Server error"});
  }
}

export const updateNote = async (req,res) => {
  try{
      const id = req.params.id;
      const {title,content} = req.body;
      const updatedNote = await Note.findByIdAndUpdate(id,{title,content},{new:true});
      if(!updateNote) return res.status(500).json({message:"Note not found"});
      res.status(200).json({message:`Note updated successfully with id ${id}`});
  }catch(error){
      console.error("Error fetching notes",error);
      res.status(500).json({message:"Server error"});
  }
}

export const deleteNote = async (req,res) => {
  try{
      const id = req.params.id;
      const deleteNote = await Note.findByIdAndDelete(id);
      if(!deleteNote) return res.status(404).json({message:"Note not found"});
      res.status(200).json({message:`Note deleted with id ${id}`})
  }catch(error){
      console.error("Error in deleting  notes",error);
      res.status(500).json({message:"Server error"});
  }
}

export const getNotesById = async (req,res) => {
  try{
    const id = req.params.id;
    const note = await Note.findById(id)
    if(!note) return res.status(404).json({message:"Note not found"});
    res.status(200).json(note);
  }catch(error){
    console.error("Error in deleting  notes",error);
    res.status(500).json({message:"Server error"});
  }
}
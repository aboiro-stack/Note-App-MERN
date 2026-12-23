import mongoose from "mongoose";
import Note from "./models/Note.js";

// A malformed id or a missing field is the client's mistake, so answer 400 instead of 500.
const isBadInput = (error) =>
   error instanceof mongoose.Error.CastError ||
   error instanceof mongoose.Error.ValidationError;

 export async function getAllNotes(_,res) {
    try {
      const notes = await Note.find().sort({createdAt: -1 });
      res.status(200).json(notes);
    } catch (error) {
      console.error("Error in getAllNotes controller", error);
      res.status(500).json({message: "Internal server error"});
    }
 }

 export async function getNoteById(req, res){
   try {
      const note = await Note.findById(req.params.id);
      if (!note) return res.status(404).json({message:"Note not found!"});
         res.json(note);
   } catch (error) {
      if (isBadInput(error)) return res.status(400).json({ message: "Invalid note data" });
      console.error("Error in getNoteById controller", error);
      res.status(500).json({message: "Internal server error"});    
   }
 }

 export async function createNote(req,res) {
    try {
      const {title, content} = req.body;
      const note = new Note({title, content});

      const savedNote = await note.save();
      res.status(201).json(savedNote);
    } catch (error) {
      if (isBadInput(error)) return res.status(400).json({ message: "Invalid note data" });
      console.error("Error in createNote controller", error);
      res.status(500).json({message: "Internal server error"});
    }
 }

 export async function updateNote(req,res) {
   try {
      
      const {title,content}= req.body;
      const updatedNote = await Note.findByIdAndUpdate (
         req.params.id,
         {title,content},
         {
            new: true,
            runValidators: true,
         }
      );

      if (!updatedNote){
         return res.status(404).json({ message:"Note not found"});
      } 
      return res.status(200).json({updatedNote});

   }  catch (error) {
      if (isBadInput(error)) return res.status(400).json({ message: "Invalid note data" });
      console.error("Error in updateNote controller", error);
      return res.status(500).json({message: "Internal server error"});
   }
}

export async function deleteNote(req,res) {
    try {
      const deletedNote = await Note.findByIdAndDelete(req.params.id);
      if(!deletedNote) return res.status(404).json({ message:"Note not found"});
      res.status(200).json({message:"Note deleted successfully!" });

    } catch (error) {
      if (isBadInput(error)) return res.status(400).json({ message: "Invalid note data" });
      console.error("Error in deleteNote controller", error);
      return res.status(500).json({message: "Internal server error"});      
    }
}
 
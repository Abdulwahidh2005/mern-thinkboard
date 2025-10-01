import { createNote, deleteNote, getAllNotes, getNotesById, updateNote } from '../controllers/notesController.js';
import express from "express";

const router = express.Router();


router.get("/",getAllNotes);

router.post("/",createNote);

router.put("/:id",updateNote);

router.delete("/:id",deleteNote);

router.get("/:id",getNotesById)

 export default router;

//mongodb+srv://noteapp:<db_password>@cluster0.jie8t1l.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

//noteapp@123
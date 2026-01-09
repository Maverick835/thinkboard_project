import Note from "../models/Note.js"

export const getAllNotes = async (req, resp) =>{
    try {
        const notes = await Note.find().sort({createdAt: -1});  // in sort create -1 means newest first
        resp.status(200).json(notes);
    } catch (error) {
        console.error("Error in getAllNotes controller", error);
        resp.status(500).json({message: "Internal server error"});
    }
}

export const getNoteById = async (req,resp) =>{
    try {
        const note = await Note.findById(req.params.id)
        if(!note) return resp.status(404).json({message: "Note not found"});
        resp.json(note);
    } catch (error) {
        console.error("Error in getNoteById controller", error);
        resp.status(500).json({message: "Internal server error"});
    }
}

export const createNote = async (req, resp) =>{
    try {
        const {title, content} = req.body
        const note = new Note({title, content});

        const savedNote = await note.save();
        resp.status(201).json(savedNote);
    } catch (error) {
        console.error("Error in createNote controller", error);
        resp.status(500).json({message: "Internal server error"});
    }
}

export const updateNote = async (req, resp) =>{
    try {
        const {title, content} = req.body
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, 
            {new: true, });
        if(!updatedNote) return resp.status(404).json({message: "Note not found"})
        resp.status(200).json(updatedNote);
    } catch (error) {
        console.error("Error in updateNote controller", error);
        resp.status(500).json({message: "Internal server error"});
    }
}

export const deleteNote = async (req, resp) =>{
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id)
        if(!deletedNote) return resp.status(404).json({message: "Note not found"});
        resp.status(200).json({message: "Note deleted successfully"})
    } catch (error) {
        console.error("Error in deleteNote controller", error);
        resp.status(500).json({message: "Internal server error"});
    }
}


// Learning purpose
// // Regular function for the above 
// export function getAllNotes(req, resp){
//     // send the notes
//     resp.status(200).send("You just fetched the notes");
// }

// // And also add async
// export async function getAllNotes(req, resp){
//     // send the notes
//     resp.status(200).send("You just fetched the notes");
// }
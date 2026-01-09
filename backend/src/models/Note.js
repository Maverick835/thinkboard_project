import mongoose, { Schema } from "mongoose";

// 1. Create a schema
// 2. model based off thatt schema

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
},
{timestamps: true}  // bydefault it will give createdAT, updatedAT
);

const Note = mongoose.model("Note", noteSchema);

export default Note
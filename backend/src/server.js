import express from 'express'
// const express = require('express')
import cors from "cors"
import dotenv from "dotenv"
import path from "path"

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';

dotenv.config();

const app = express()
const PORT = process.env.PORT || 5001
const __dirname = path.resolve()


// middleware
if(process.env.NODE_ENV !== "production") {
    app.use(cors({
        origin: "http://localhost:5173",
    }));
}
app.use(express.json());  // this middleware will parse the json bodies: req.body
app.use(rateLimiter);  // this will check ratelimiting


// Our simple custom middleware, jst to understand
// app.use((req, resp, next) =>{
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//     next();
// });

app.use("/api/notes", notesRoutes);

if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req, resp) => {
        resp.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
    });
}

connectDB().then(() =>{
    app.listen(PORT, () => {
       console.log('Server Started on PORT:', PORT)
    });
})
    
    
    
    
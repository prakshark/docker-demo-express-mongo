import express from "express";
import type{Request, Response} from "express";
import cors from "cors";
import mongoose from "mongoose";
import Data from "./models/data.model.js";

const app = express();

app.use(cors());
app.use(express.json());

async function connectDB() {
    const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:5001/demoDB';
    try {
        await mongoose.connect(mongoUrl);
        console.log('✅ Connected to MongoDB!');
    } catch (err) {
        console.error('❌ Failed to connect:', err);
    }
}

async function addData(req: Request, res: Response) {
    const {name} = req.body;
    const newData = new Data({
        name: name
    });
    await newData.save();

    return res.status(201).json({
        status: 201,
        message: "Data saved",
        data: newData
    })
}

app.post("/data", addData);
app.post("/", (req: Request, res: Response) => {
    res.status(200).json({
        status: 200,
        message: "API Working"
    })
})

connectDB()
.then(() => {
    app.listen(5000, () => {
        console.log(`Server listening at port 5000`);
    });
})
.catch((err) => {
    console.error({
        message: "Error initializing the server",
        error: err.message
    })
})
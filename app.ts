import express from 'express';
import cors from 'cors';
import {config} from "dotenv"
import cookiesParser from "cookie-parser"
import authRoute from './src/routes/auth.route';
import { errorHandler } from './src/utils/errorHandler';

const app = express();
config();
const corsOptions = {
    origin: "http://localhost:5173",
    credentials: true,
    optionsSuccessStatus: 200
}



app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookiesParser());



// Routes
app.use("/api/auth",authRoute)



app.use(errorHandler)
export { app };
import express from 'express';
import cors from 'cors';
import { config } from "dotenv";
import cookiesParser from "cookie-parser";
import authRoute from './src/routes/auth.route';
import { errorHandler } from './src/utils/errorHandler';
import { serve, setup } from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import profileRoute from './src/routes/profile.route';

const app = express();
config();

// Swagger Definition
const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0", // Latest standard
        info: {
            title: "Auth API Documentation",
            version: "1.0.0",
            description: "A secure authentication API",
        },
        servers: [
            {
                url: "http://localhost:8000/api", // Adjust to your base URL
            },
        ],
    },
    // Path to the API docs (files where you write @openapi comments)
    apis: ["./src/routes/*.ts", "./src/controllers/*.ts"], 
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

const corsOptions = {
    origin: "http://localhost:5173",
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookiesParser());

// Serve Swagger UI
app.use('/api-docs', serve, setup(swaggerSpec));

// Routes
app.use("/api/auth", authRoute);
app.use("/user",profileRoute)

app.use(errorHandler);

export { app };
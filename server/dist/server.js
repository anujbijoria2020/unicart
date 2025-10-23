import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cookieParser from 'cookie-parser';
import router from './routes/authRoutes.js';
import authRouter from './routes/authRoutes.js';
import productRouter from './routes/productRoutes.js';
import userProductRouter from './routes/userProductRouter.js';
dotenv.config();
//express app
const PORT = process.env.PORT || 3000;
const app = express();
//middlewares 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept", "Cache-Control", "Expires"],
    credentials: true
}));
app.use(cookieParser());
//mogodb connection 
mongoose.connect(process.env.MONGO_URI || "").then(() => {
    console.log("Mongo db connected successfully");
}).catch((err) => {
    console.log(`Mongo db connection failed due to ${err}`);
});
//routes
app.use("/api/auth", authRouter);
app.use("/api/admin/products", productRouter);
app.use("/api/shop/products", userProductRouter);
//server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//# sourceMappingURL=server.js.map
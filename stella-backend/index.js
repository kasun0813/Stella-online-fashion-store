import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import "dotenv/config";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken";
import productRouter from "./routes/productRouter.js";
import cors from "cors";
import categoryRouter from "./routes/categoryRouter.js";
import inventoryRouter from "./routes/inventoryRouter.js";
import collectionRouter from "./routes/collectionRouter.js";
import promotionRouter from "./routes/promotionRouter.js";

dotenv.config();

const app = express();

//middlware
app.use(cors());
app.use(express.json());


app.use((req, res, next) => {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
        return next();
    }

    const token = authHeader.replace(/^Bearer\s+/, "");

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err || !decoded) {
            return res.status(401).json({
                message: "Invalid or expired token. Please log in."
            });
        }
        req.user = decoded;
        next();
    });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  }) 
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err.message);
  });

app.use("/api/users",userRouter)
app.use("/api/products",productRouter)
app.use("/api/categories",categoryRouter);
app.use("/api/inventory", inventoryRouter);
app.use("/api/collections", collectionRouter);
app.use("/api/promotions", promotionRouter);



app.listen(5000, () => {
  console.log("Server is running on port 5000");
});


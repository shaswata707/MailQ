import express from "express";
import dotenv from "dotenv";
dotenv.config();
import authRouter from "./authRouter.js";
import cors from "cors";
import connectDb from "./dbConnect.js";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());
connectDb();

app.use("/auth", authRouter);

app.listen(PORT, () => {
  console.log("server is running on port " + PORT);
});

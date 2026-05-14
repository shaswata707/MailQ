import express from "express";
import dotenv from "dotenv";
dotenv.config();
import authRouter from "./routes/authRoutes.js";
import queueRouter from "./routes/queueRoutes.js";
import projectRouter from "./routes/projectRoutes.js";
import cors from "cors";
import connectDb from "./dbConnect.js";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(cors());
connectDb();

app.use("/auth", authRouter);
app.use("/queue", queueRouter);
app.use("/projects", projectRouter);

app.listen(PORT, () => {
  console.log("server is running on port " + PORT);
});

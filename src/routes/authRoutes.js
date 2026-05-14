import express from "express";
import registerUserController from "../controllers/auth/registerUserController.js";
import { loginUserController } from "../controllers/auth/loginUserController.js";

const authRouter = express.Router();

authRouter.post("/register", registerUserController);
authRouter.post("/login", loginUserController);

export default authRouter;

import registerUser, {
  getQueueJobs,
  getQueueStats,
  getRepeatableJobs,
} from "./authController.js";
import express from "express";

const authRouter = express.Router();

authRouter.post("/register", registerUser);
authRouter.get("/queue/stats", getQueueStats);
authRouter.get("/queue/jobs", getQueueJobs);
authRouter.get("/queue/repeatable", getRepeatableJobs);

export default authRouter;

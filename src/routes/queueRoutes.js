import express from "express";
import { getQueueStatsController } from "../controllers/queue/getQueueStatsController.js";
import { getQueueJobsController } from "../controllers/queue/getQueueJobsController.js";
import { getRepeatableJobsController } from "../controllers/queue/getRepeatableJobsController.js";
import { requireApiKey } from "../middleware/apiKeyAuthMiddleware.js";

const queueRouter = express.Router();

queueRouter.use(requireApiKey);

queueRouter.get("/stats", getQueueStatsController);
queueRouter.get("/jobs", getQueueJobsController);
queueRouter.get("/repeatable", getRepeatableJobsController);

export default queueRouter;

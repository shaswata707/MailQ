import express from "express";
import { createProjectController } from "../controllers/project/createProjectController.js";
import { getProjectsController } from "../controllers/project/getProjectsController.js";
import { getProjectByIdController } from "../controllers/project/getProjectByIdController.js";
import { updateProjectController } from "../controllers/project/updateProjectController.js";
import { deleteProjectController } from "../controllers/project/deleteProjectController.js";
import { generateProjectApiKeyController } from "../controllers/project/generateProjectApiKeyController.js";
import { requireApiKey } from "../middleware/apiKeyAuthMiddleware.js";

const projectRouter = express.Router();

projectRouter.post("/", createProjectController);
projectRouter.get("/", getProjectsController);
projectRouter.get("/:projectId", requireApiKey, getProjectByIdController);
projectRouter.put("/:projectId", requireApiKey, updateProjectController);
projectRouter.delete("/:projectId", requireApiKey, deleteProjectController);
projectRouter.post(
  "/:projectId/api-key/generate",
  generateProjectApiKeyController,
);

export default projectRouter;

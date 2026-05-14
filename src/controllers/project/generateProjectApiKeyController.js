import mongoose from "mongoose";
import { generateProjectApiKeyService } from "../../services/project/generateProjectApiKeyService.js";

export const generateProjectApiKeyController = async (req, res) => {
  const { projectId } = req.params;
  const { name } = req.body;

  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    return res.status(400).json({ message: "Invalid project id" });
  }

  try {
    const result = await generateProjectApiKeyService({ projectId, name });

    if (!result.ok) {
      return res.status(result.status).json({ message: result.message });
    }

    return res.status(result.status).json(result.data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

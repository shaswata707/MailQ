import mongoose from "mongoose";
import { getProjectByIdService } from "../../services/project/getProjectByIdService.js";

export const getProjectByIdController = async (req, res) => {
  const { projectId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    return res.status(400).json({ message: "Invalid project id" });
  }

  try {
    const result = await getProjectByIdService(projectId);

    if (!result.ok) {
      return res.status(result.status).json({ message: result.message });
    }

    return res.status(result.status).json(result.data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

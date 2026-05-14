import mongoose from "mongoose";
import { deleteProjectService } from "../../services/project/deleteProjectService.js";

export const deleteProjectController = async (req, res) => {
  const { projectId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    return res.status(400).json({ message: "Invalid project id" });
  }

  try {
    const result = await deleteProjectService(projectId);

    if (!result.ok) {
      return res.status(result.status).json({ message: result.message });
    }

    return res.status(result.status).json(result.data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

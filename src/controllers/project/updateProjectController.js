import mongoose from "mongoose";
import { updateProjectService } from "../../services/project/updateProjectService.js";

const ALLOWED_UPDATES = ["name", "description", "isActive"];

export const updateProjectController = async (req, res) => {
  const { projectId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(projectId)) {
    return res.status(400).json({ message: "Invalid project id" });
  }

  const updates = Object.fromEntries(
    Object.entries(req.body).filter(([key]) => ALLOWED_UPDATES.includes(key)),
  );

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      message:
        "At least one valid field is required: name, description, isActive",
    });
  }

  try {
    const result = await updateProjectService({ projectId, updates });

    if (!result.ok) {
      return res.status(result.status).json({ message: result.message });
    }

    return res.status(result.status).json(result.data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

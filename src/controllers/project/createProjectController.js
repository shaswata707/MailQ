import mongoose from "mongoose";
import { createProjectService } from "../../services/project/createProjectService.js";

export const createProjectController = async (req, res) => {
  const { name, description = "", owner, isActive } = req.body;

  if (!name || !owner) {
    return res.status(400).json({ message: "Name and owner are required" });
  }

  if (!mongoose.Types.ObjectId.isValid(owner)) {
    return res.status(400).json({ message: "Invalid owner id" });
  }

  try {
    const result = await createProjectService({
      name,
      description,
      owner,
      isActive,
    });

    return res.status(result.status).json(result.data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

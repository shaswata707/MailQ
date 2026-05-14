import mongoose from "mongoose";
import { getProjectsService } from "../../services/project/getProjectsService.js";

export const getProjectsController = async (req, res) => {
  const owner = req.query.owner;

  if (owner && !mongoose.Types.ObjectId.isValid(owner)) {
    return res.status(400).json({ message: "Invalid owner id" });
  }

  try {
    const result = await getProjectsService({ owner });
    return res.status(result.status).json(result.data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

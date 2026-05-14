import { getRepeatableJobsService } from "../../services/queue/getRepeatableJobsService.js";

export const getRepeatableJobsController = async (_req, res) => {
  try {
    const data = await getRepeatableJobsService();
    return res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

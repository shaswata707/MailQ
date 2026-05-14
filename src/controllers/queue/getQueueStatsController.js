import { getQueueStatsService } from "../../services/queue/getQueueStatsService.js";

export const getQueueStatsController = async (_req, res) => {
  try {
    const data = await getQueueStatsService();
    return res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

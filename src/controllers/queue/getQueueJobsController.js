import { getQueueJobsService } from "../../services/queue/getQueueJobsService.js";

export const getQueueJobsController = async (req, res) => {
  const start = Number(req.query.start ?? 0);
  const end = Number(req.query.end ?? 49);

  try {
    const data = await getQueueJobsService({ start, end });
    return res.status(200).json(data);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

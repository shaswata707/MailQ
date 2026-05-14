import emailQueue from "../../queue/Queue.js";

export const getQueueStatsService = async () => {
  const counts = await emailQueue.getJobCounts(
    "waiting",
    "active",
    "completed",
    "failed",
    "delayed",
    "paused",
  );

  return { counts };
};

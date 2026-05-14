import emailQueue from "../../queue/Queue.js";

export const getQueueJobsService = async ({ start, end }) => {
  const jobs = await emailQueue.getJobs(
    ["waiting", "active", "completed", "failed", "delayed"],
    start,
    end,
  );

  const formattedJobs = await Promise.all(
    jobs.map(async (job) => ({
      id: job.id,
      name: job.name,
      data: job.data,
      attemptsMade: job.attemptsMade,
      timestamp: job.timestamp,
      failedReason: job.failedReason,
      state: await job.getState(),
    })),
  );

  return { jobs: formattedJobs, start, end };
};

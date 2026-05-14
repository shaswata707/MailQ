import emailQueue from "../../queue/Queue.js";

export const getRepeatableJobsService = async () => {
  const repeatableJobs = await emailQueue.getRepeatableJobs();
  return { repeatableJobs };
};

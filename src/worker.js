import { Worker } from "bullmq";
import redisConnection from "./redis.js";
import { sendEmail } from "./mailSender.js";

const emailWorker = new Worker(
  "emailQueue",
  async (job) => {
    console.log("Processing job", job.id, job.data);

    const { email, payload } = job.data;
    await sendEmail(email, payload);
  },
  {
    connection: redisConnection,
  },
);

emailWorker.on("completed", (job) => {
  console.log("Job completed", job.id);
});

emailWorker.on("failed", (job, err) => {
  console.error("Job failed", job.id, err);
});

import User from "./User.js";
import emailQueue from "./Queue.js";
import bcrypt from "bcryptjs";

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Please enter all fields correctly" });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashedPassword });

    await emailQueue.add(
      "sendEmail",
      {
        email,
        payload: {
          subject: "HI",
          text: "Welcome to the service",
        },
      },
      {
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 5000,
        },
        removeOnComplete: true,
        removeOnFail: false,
      },
    );

    // add more jobs in q and get this done in priority order

    return res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getQueueStats = async (_req, res) => {
  try {
    const counts = await emailQueue.getJobCounts(
      "waiting",
      "active",
      "completed",
      "failed",
      "delayed",
      "paused",
    );

    return res.status(200).json({ counts });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getQueueJobs = async (req, res) => {
  const start = Number(req.query.start ?? 0);
  const end = Number(req.query.end ?? 49);

  try {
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

    return res.status(200).json({ jobs: formattedJobs, start, end });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getRepeatableJobs = async (_req, res) => {
  try {
    const repeatableJobs = await emailQueue.getRepeatableJobs();
    return res.status(200).json({ repeatableJobs });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

export default registerUser;

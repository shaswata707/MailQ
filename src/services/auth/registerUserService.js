import bcrypt from "bcryptjs";
import User from "../../models/User.js";
import emailQueue from "../../queue/Queue.js";

const addWelcomeEmailJob = async (email) => {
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
};

export const registerUserService = async ({ name, email, password }) => {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return { ok: false, status: 409, message: "User already exists" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashedPassword });
  await addWelcomeEmailJob(email);

  return { ok: true, status: 201, message: "User created successfully" };
};

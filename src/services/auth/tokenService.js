import crypto from "crypto";
import jwt from "jsonwebtoken";

const ACCESS_TOKEN_TTL_MINUTES = Number(
  process.env.ACCESS_TOKEN_TTL_MINUTES || 15,
);
const REFRESH_TOKEN_TTL_DAYS = Number(process.env.REFRESH_TOKEN_TTL_DAYS || 7);
const TOKEN_SECRET = process.env.TOKEN_SECRET || "dev-secret-change-me";

export const createAccessToken = (userId) => {
  const expiresIn = ACCESS_TOKEN_TTL_MINUTES * 60;

  return {
    token: jwt.sign(
      {
        type: "access",
      },
      TOKEN_SECRET,
      {
        subject: String(userId),
        expiresIn,
      },
    ),
    expiresIn,
  };
};

export const createRefreshToken = (userId) => {
  const expiresIn = REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60;

  return {
    token: jwt.sign(
      {
        type: "refresh",
        jti: crypto.randomUUID(),
      },
      TOKEN_SECRET,
      {
        subject: String(userId),
        expiresIn,
      },
    ),
    expiresIn,
  };
};

export const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

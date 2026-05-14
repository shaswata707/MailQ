import crypto from "crypto";
import ApiKey from "../models/ApiKey.js";

const API_KEY_HEADER = "x-api-key";

const extractApiKey = (req) => {
  const fromHeader = req.get(API_KEY_HEADER);

  if (fromHeader) {
    return fromHeader.trim();
  }

  const authorization = req.get("authorization");

  if (!authorization) {
    return null;
  }

  if (authorization.startsWith("ApiKey ")) {
    return authorization.slice(7).trim();
  }

  if (authorization.startsWith("Bearer ")) {
    return authorization.slice(7).trim();
  }

  return null;
};

const hashApiKey = (apiKey) =>
  crypto.createHash("sha256").update(apiKey).digest("hex");

export const requireApiKey = async (req, res, next) => {
  const rawApiKey = extractApiKey(req);

  if (!rawApiKey) {
    return res.status(401).json({ message: "API key is required" });
  }

  try {
    const keyHash = hashApiKey(rawApiKey);
    const apiKeyDoc = await ApiKey.findOne({ keyHash }).select(
      "_id keyHash project user isActive expiresAt",
    );

    if (!apiKeyDoc) {
      return res.status(401).json({ message: "Invalid API key" });
    }

    if (!apiKeyDoc.isActive) {
      return res.status(401).json({ message: "API key is inactive" });
    }

    if (apiKeyDoc.expiresAt <= new Date()) {
      return res.status(401).json({ message: "API key has expired" });
    }

    if (
      req.params.projectId &&
      String(apiKeyDoc.project) !== String(req.params.projectId)
    ) {
      return res
        .status(403)
        .json({ message: "API key is not valid for this project" });
    }

    req.apiKeyContext = {
      apiKeyId: String(apiKeyDoc._id),
      projectId: String(apiKeyDoc.project),
      userId: String(apiKeyDoc.user),
    };

    await ApiKey.updateOne(
      { _id: apiKeyDoc._id },
      {
        $set: {
          lastUsedAt: new Date(),
        },
      },
    );

    return next();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

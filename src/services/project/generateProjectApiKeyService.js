import crypto from "crypto";
import ApiKey from "../../models/ApiKey.js";
import Project from "../../models/Project.js";

const API_KEY_TTL_DAYS = 7;
const API_KEY_PREFIX = "mq_live_";

const generateRawApiKey = () =>
  API_KEY_PREFIX + crypto.randomBytes(32).toString("hex");

const hashApiKey = (apiKey) =>
  crypto.createHash("sha256").update(apiKey).digest("hex");

export const generateProjectApiKeyService = async ({ projectId, name }) => {
  const project = await Project.findById(projectId).select("owner");

  if (!project) {
    return {
      ok: false,
      status: 404,
      message: "Project not found",
    };
  }

  const existingApiKey = await ApiKey.findOne({ project: projectId }).select(
    "_id",
  );
  const rawApiKey = generateRawApiKey();
  const keyHash = hashApiKey(rawApiKey);
  const expiresAt = new Date(
    Date.now() + API_KEY_TTL_DAYS * 24 * 60 * 60 * 1000,
  );
  const keyPrefix = rawApiKey.slice(0, 16);

  const apiKeyDocument = await ApiKey.findOneAndUpdate(
    { project: projectId },
    {
      name: name?.trim() || "Default API Key",
      keyHash,
      keyPrefix,
      project: projectId,
      user: project.owner,
      isActive: true,
      expiresAt,
      lastUsedAt: null,
    },
    {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
      runValidators: true,
    },
  );

  return {
    ok: true,
    status: existingApiKey ? 200 : 201,
    data: {
      message: existingApiKey
        ? "API key rotated successfully"
        : "API key generated successfully",
      apiKey: rawApiKey,
      expiresAt,
      projectId: String(projectId),
      apiKeyId: String(apiKeyDocument._id),
    },
  };
};

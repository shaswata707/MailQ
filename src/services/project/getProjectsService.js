import Project from "../../models/Project.js";

export const getProjectsService = async ({ owner }) => {
  const query = owner ? { owner } : {};
  const projects = await Project.find(query).sort({ createdAt: -1 });

  return {
    ok: true,
    status: 200,
    data: { projects },
  };
};

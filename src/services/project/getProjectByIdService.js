import Project from "../../models/Project.js";

export const getProjectByIdService = async (projectId) => {
  const project = await Project.findById(projectId);

  if (!project) {
    return {
      ok: false,
      status: 404,
      message: "Project not found",
    };
  }

  return {
    ok: true,
    status: 200,
    data: { project },
  };
};

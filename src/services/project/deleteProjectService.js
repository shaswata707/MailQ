import Project from "../../models/Project.js";

export const deleteProjectService = async (projectId) => {
  const project = await Project.findByIdAndDelete(projectId);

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
    data: {
      message: "Project deleted successfully",
    },
  };
};

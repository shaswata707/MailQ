import Project from "../../models/Project.js";

export const updateProjectService = async ({ projectId, updates }) => {
  const project = await Project.findByIdAndUpdate(projectId, updates, {
    new: true,
    runValidators: true,
  });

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
      message: "Project updated successfully",
      project,
    },
  };
};

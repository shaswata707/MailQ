import Project from "../../models/Project.js";

export const createProjectService = async ({
  name,
  description,
  owner,
  isActive,
}) => {
  const project = await Project.create({
    name,
    description,
    owner,
    isActive,
  });

  return {
    ok: true,
    status: 201,
    data: {
      message: "Project created successfully",
      project,
    },
  };
};

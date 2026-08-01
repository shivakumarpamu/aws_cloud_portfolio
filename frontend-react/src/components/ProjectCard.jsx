export default function ProjectCard({ project }) {
  return (
    <tr className="even:bg-gray-900/60">
      <td className="border border-gray-700 px-3 py-2 text-left">{project?.project_id || project?.id || "N/A"}</td>
      <td className="border border-gray-700 px-3 py-2 text-left">{project?.project_name || project?.name || "N/A"}</td>
      <td className="border border-gray-700 px-3 py-2 text-left">
        {project?.github_repo || project?.repo || project?.github ? (
          <a
            href={project?.github_repo || project?.repo || project?.github}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 hover:underline"
          >
            {project?.github_repo || project?.repo || project?.github}
          </a>
        ) : (
          "N/A"
        )}
      </td>
      <td className="border border-gray-700 px-3 py-2 text-left">{project?.status || "Active"}</td>
    </tr>
  );
}
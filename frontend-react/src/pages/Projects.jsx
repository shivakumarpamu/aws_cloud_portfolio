import { useEffect, useState } from "react";
import { getProjects } from "../services/api";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    getProjects().then((res) => {
      const payload = res?.data;
      const parsedBody = typeof payload?.body === "string" ? JSON.parse(payload.body) : payload?.body || payload;
      const normalizedProjects = Array.isArray(parsedBody) ? parsedBody : parsedBody ? [parsedBody] : [];
      setProjects(normalizedProjects);
    });
  }, []);

  const sortedProjects = [...projects].sort((a, b) => {
    const aValue = String(a?.project_id ?? a?.id ?? "").toLowerCase();
    const bValue = String(b?.project_id ?? b?.id ?? "").toLowerCase();

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const toggleSort = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  return (
    <div className="scb-main scb-page-section">
      <h1 className="text-3xl font-bold mb-6 text-white">Projects</h1>
      <section className="scb-panel mb-8">
        <div className="scb-page-header">
          <div>
            <p className="scb-page-meta">Selected work samples</p>
            <h1 className="scb-page-title">Projects built for cloud scale, performance, and clean user experiences.</h1>
          </div>
        </div>
        <p className="mb-4">
          Browse a curated set of web and cloud projects showcasing React frontends, AWS-backed APIs, security best practices, and modern deployment workflows.
        </p>
      </section>

      <section className="scb-panel">
        <div className="scb-page-header">
          <h2 className="scb-page-title">Project list</h2>
        </div>

        {projects.length === 0 ? (
          <p>Loading projects...</p>
        ) : (
          <div className="overflow-x-auto rounded-md border-2 border-black">
            <table className="min-w-full border-collapse text-sm text-white">
              <thead className="bg-gray-800">
                <tr>
                  <th
                    className="cursor-pointer border border-black bg-gray-800 px-3 py-2 text-left"
                    onClick={toggleSort}
                    style={{ cursor: "pointer" }}
                  >
                    Project ID {sortOrder === "asc" ? "↑" : "↓"}
                  </th>
                  <th className="border border-black bg-gray-800 px-3 py-2 text-left">Project Name</th>
                  <th className="border border-black bg-gray-800 px-3 py-2 text-left">GitHub Repo</th>
                  <th className="border border-black bg-gray-800 px-3 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700 bg-gray-800">
            {sortedProjects.map((p, i) => (
              <ProjectCard key={i} project={p} />
            ))}
            </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
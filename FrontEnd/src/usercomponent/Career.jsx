import React, { useEffect, useState } from "react";
import axios from "axios";

const Careers = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/career");
        // support either an array or wrapped response like { jobs: [...] }
        const data = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.jobs)
          ? res.data.jobs
          : [];
        if (mounted) setJobs(data);
      } catch (err) {
        console.error("Failed to fetch careers:", err);
        if (mounted) setError("Failed to load jobs. See console for details.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <p className="text-center mt-6">Loading...</p>;
  if (error) return <p className="text-center mt-6 text-red-600">{error}</p>;
  if (jobs.length === 0) return <p className="text-center mt-6">No jobs found.</p>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        🚀 Career Opportunities
      </h2>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job, idx) => {
          // normalize skills to array of strings
          const skills =
            typeof job.required_skills === "string"
              ? job.required_skills.split(",").map(s => s.trim()).filter(Boolean)
              : Array.isArray(job.required_skills)
              ? job.required_skills
              : [];

          // format salary safely
          let salaryDisplay = "-";
          if (job.expected_salary !== undefined && job.expected_salary !== null && job.expected_salary !== "") {
            const n = Number(job.expected_salary);
            salaryDisplay = isFinite(n) ? n.toLocaleString() + " PKR" : String(job.expected_salary);
          }

          return (
            <article
              key={job._id ?? job.id ?? idx}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transform hover:-translate-y-1 transition duration-300"
            >
              <h3 className="text-xl font-bold text-blue-600 mb-2">{job.title ?? "Untitled"}</h3>
              <p className="text-gray-600 mb-4">{job.description ?? "No description provided."}</p>

              <p className="mb-2">
                <span className="font-semibold text-gray-800">Domain:</span> {job.domain ?? "-"}
              </p>

              <div className="mb-3">
                <span className="font-semibold text-gray-800">Required skills:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {skills.length > 0 ? (
                    skills.map((skill, i) => (
                      <span key={i} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 ml-2">Not specified</span>
                  )}
                </div>
              </div>

              <p className="mb-2">
                <span className="font-semibold text-gray-800">Education path:</span> {job.education_path ?? "-"}
              </p>

              <p className="mt-3 text-lg font-semibold text-green-600">💰 {salaryDisplay}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default Careers;

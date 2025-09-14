import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Internship type
type Internship = {
  _id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  duration: string;
  stipend: string;
  skills: string[];
  level: "Beginner" | "Intermediate" | "Advanced";
  employeeCount: string;
  completed: boolean;
  createdAt: string;
};

const InternshipList: React.FC = () => {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // ✅ Fetch all internships
  const fetchInternships = async () => {
    try {
      setLoading(true);

      const res = await axios.get<Internship[]>(
        "http://127.0.0.1:2000/api/internships"
      );
      setInternships(res.data);
    } catch (err) {
      console.error("Error fetching internships:", err);
      setError("Failed to load internships.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch data on component mount
  useEffect(() => {
    fetchInternships();
  }, []);

  // ✅ Mark internship as completed
  const markAsCompleted = async (internship: Internship) => {
    try {
      // FIXED: Correct way to pass ID using backticks
      await axios.patch(
        `http://127.0.0.1:2000/api/internships/${internship._id}`,
        {
          completed: true,
        }
      );

      // Refresh internships list
      fetchInternships();
    } catch (err) {
      alert("Failed to mark as completed.");
      console.error(err);
    }
  };

  if (loading) return <p>Loading internships...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Available Internships</h1>

      {internships.length === 0 && <p>No internships available.</p>}

      {internships.map((job) => (
        <div
          key={job._id}
          className="border p-4 mb-4 rounded shadow-sm bg-white"
        >
          <h2 className="text-xl font-semibold">{job.title}</h2>
          <p>
            <strong>Company:</strong> {job.company}
          </p>
          <p>
            <strong>Employees:</strong> {job.employeeCount}
          </p>
          <p>
            <strong>Location:</strong> {job.location}
          </p>
          <p>
            <strong>Duration:</strong> {job.duration}
          </p>
          <p>
            <strong>Stipend:</strong> {job.stipend}
          </p>
          <p>
            <strong>Level:</strong> {job.level}
          </p>
          <p>
            <strong>Skills:</strong> {job.skills.join(", ")}
          </p>
          <p>{job.description}</p>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => markAsCompleted(job)}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Mark as Completed
            </button>

            <button
              onClick={() => navigate(`/companyaply/${job._id}`)}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
            >
              Apply Now
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InternshipList;

import React, { useEffect, useState } from "react";
import axios from "axios";

type Internship = {
  _id: string;
  title: string;
  company: string;
  description: string;
  location: string;
  duration: string;
  stipend: string;
  skills: string[];
  employeeCount: number;
  level: "Beginner" | "Intermediate" | "Advanced";
};

type Application = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  resume?: string;
  coverLetter?: string;
};

const CompanyDashboard: React.FC = () => {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedInternship, setSelectedInternship] = useState<string>("");
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    duration: "",
    stipend: "",
    skills: "",
    employeeCount: 0,
    level: "Beginner",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:2000/api/internships");
      setInternships(res.data.data);
    } catch (error) {
      console.error("Error fetching internships:", error);
    }
  };

  const fetchApplications = async (id: string) => {
    setSelectedInternship(id);
    try {
      const res = await axios.get(
        `http://127.0.0.1:2000/api/companyaply/internship/${id}`
      );
      setApplications(res.data.data);
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddInternship = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(",").map((skill) => skill.trim()),
        employeeCount: Number(formData.employeeCount),
      };

      await axios.post("http://127.0.0.1:2000/api/internships", payload);
      setMessage("Internship added successfully!");
      setFormData({
        title: "",
        company: "",
        description: "",
        location: "",
        duration: "",
        stipend: "",
        skills: "",
        employeeCount: 0,
        level: "Beginner",
      });

      fetchInternships();
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Failed to add internship.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto mt-10 p-6">
      <h2 className="text-3xl font-bold mb-8 text-center text-green-700">
        Company Dashboard
      </h2>

      {/* Add Internship Form */}
      <div className="mb-10 bg-white shadow-md rounded-lg p-6">
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Add New Internship</h3>
        {message && (
          <div className="mb-4 p-3 rounded bg-green-100 text-green-800 text-center">
            {message}
          </div>
        )}
        <form
          onSubmit={handleAddInternship}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Internship Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={formData.company}
            onChange={handleChange}
            required
            className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="p-3 border rounded h-24 col-span-1 md:col-span-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          ></textarea>
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
            className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="text"
            name="duration"
            placeholder="Duration"
            value={formData.duration}
            onChange={handleChange}
            required
            className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="text"
            name="stipend"
            placeholder="Stipend"
            value={formData.stipend}
            onChange={handleChange}
            required
            className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={formData.skills}
            onChange={handleChange}
            required
            className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <input
            type="number"
            name="employeeCount"
            placeholder="Employee Count"
            value={formData.employeeCount}
            onChange={handleChange}
            required
            className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <select
            name="level"
            value={formData.level}
            onChange={handleChange}
            className="p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="col-span-1 md:col-span-2 p-3 bg-green-600 text-white rounded hover:bg-green-700 disabled:bg-gray-400"
          >
            {loading ? "Adding..." : "Add Internship"}
          </button>
        </form>
      </div>

      {/* Internship List */}
      <div className="mb-10">
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Your Internships</h3>
        {internships.length === 0 ? (
          <p className="text-gray-600">No internships added yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {internships.map((internship) => (
              <div
                key={internship._id}
                className="border rounded-lg p-4 shadow hover:shadow-lg transition cursor-pointer"
                onClick={() => fetchApplications(internship._id)}
              >
                <h4 className="text-xl font-bold text-green-700 mb-2">{internship.title}</h4>
                <p className="text-gray-700 mb-1">
                  <strong>Company:</strong> {internship.company}
                </p>
                <p className="text-gray-700 mb-1">
                  <strong>Location:</strong> {internship.location}
                </p>
                <p className="text-gray-700 mb-1">
                  <strong>Duration:</strong> {internship.duration}
                </p>
                <p className="text-gray-700 mb-1">
                  <strong>Stipend:</strong> {internship.stipend}
                </p>
                <p className="text-gray-700 mb-1">
                  <strong>Skills:</strong> {internship.skills.join(", ")}
                </p>
                <p className="text-gray-700">
                  <strong>Level:</strong> {internship.level}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Applied Interns */}
      {selectedInternship && (
        <div className="mb-10">
          <h3 className="text-2xl font-semibold mb-4 text-gray-800">Applied Interns</h3>
          {applications.length === 0 ? (
            <p className="text-gray-600">No applications yet for this internship.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
                <thead className="bg-green-100 text-green-800">
                  <tr>
                    <th className="p-3 border-b">Name</th>
                    <th className="p-3 border-b">Email</th>
                    <th className="p-3 border-b">Phone</th>
                    <th className="p-3 border-b">Resume</th>
                    <th className="p-3 border-b">Cover Letter</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app._id} className="hover:bg-gray-50">
                      <td className="p-3 border-b">{app.name}</td>
                      <td className="p-3 border-b">{app.email}</td>
                      <td className="p-3 border-b">{app.phone}</td>
                      <td className="p-3 border-b">
                        {app.resume ? (
                          <a
                            href={app.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          >
                            View
                          </a>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="p-3 border-b">{app.coverLetter || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CompanyDashboard;

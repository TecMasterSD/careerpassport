import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const CompanyApply: React.FC = () => {
  const { internshipId } = useParams<{ internshipId: string }>();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resume: "",
    coverLetter: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!internshipId) {
      setMessage("Invalid internship. Please try again.");
      setLoading(false);
      return;
    }

    try {
      await axios.post("http://127.0.0.1:2000/api/companyaply", {
        internshipId,
        ...formData,
      });

      setMessage("Application submitted successfully!");
      setFormData({ name: "", email: "", phone: "", resume: "", coverLetter: "" });

      setTimeout(() => navigate("/internship"), 2000);
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Failed to submit application.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-green-700">Apply for Internship</h2>

      {message && (
        <div className="mb-4 p-3 rounded text-center bg-gray-100 text-gray-800">{message}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full p-2 border rounded"/>
        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="w-full p-2 border rounded"/>
        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required className="w-full p-2 border rounded"/>
        <input type="url" name="resume" placeholder="Resume URL" value={formData.resume} onChange={handleChange} className="w-full p-2 border rounded"/>
        <textarea name="coverLetter" placeholder="Cover Letter" value={formData.coverLetter} onChange={handleChange} className="w-full p-2 border rounded h-24"/>
        <div className="flex space-x-4">
          <button type="button" onClick={() => navigate(-1)} className="w-1/2 p-2 bg-gray-500 text-white rounded hover:bg-gray-600">Back</button>
          <button type="submit" disabled={loading} className="w-1/2 p-2 bg-green-600 text-white rounded hover:bg-green-700">
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyApply;

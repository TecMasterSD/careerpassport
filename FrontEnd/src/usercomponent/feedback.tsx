  // FeedbackPage.tsx
  import React, { useState } from "react";
  import axios from "axios";

  const FeedbackPage: React.FC = () => {
    const [category, setCategory] = useState<string>("");
    const [message, setMessage] = useState<string>("");
    const [rating, setRating] = useState<number>(1);
    const [error, setError] = useState<string>("");
    const [success, setSuccess] = useState<string>("");

    const API_URL = "http://localhost:2000/api/feedback";
  const token =
      localStorage.getItem("authToken");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError("");
      setSuccess("");

      if (!token) {
        setError("You must be logged in to submit feedback");
        return;
      }

      if (!category || !message || !rating) {
        setError("All fields are required");
        return;
      }

      try {
        await axios.post(
          API_URL,
          { category, message, rating },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCategory("");
        setMessage("");
        setRating(1);
        setSuccess("Feedback submitted successfully!");
      } catch (err: any) {
        console.error(err);
        setError(err.response?.data?.msg || "Failed to submit feedback");
      }
    };

    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Submit Feedback</h1>

        {error && <p className="text-red-500 mb-2">{error}</p>}
        {success && <p className="text-green-500 mb-2">{success}</p>}

        <form onSubmit={handleSubmit} className="border p-4 rounded shadow">
          <div className="mb-2">
            <label>Category:</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>

          <div className="mb-2">
            <label>Message:</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>

          <div className="mb-2">
            <label>Rating (1-5):</label>
            <input
              type="number"
              min={1}
              max={5}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="border p-2 w-full rounded"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    );
  };

  export default FeedbackPage;

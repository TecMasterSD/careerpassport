import React, { useEffect, useState } from "react";
import axios from "axios";

const Multimedia = () => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false); // ✅ Toggle form visibility

  const [formData, setFormData] = useState({
    title: "",
    type: "video",
    url: "",
    tags: [],
    transcript: "",
  });
  const [tagsInput, setTagsInput] = useState("");

  // Fetch multimedia on mount
  useEffect(() => {
    axios
      .get("http://localhost:2000/api/multimedia")
      .then((res) => {
        setMedia(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Fetch error:", err);
        setLoading(false);
      });
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTags = (e) => {
    setTagsInput(e.target.value);
  };

  // Submit new media
  const handleSubmit = (e) => {
    e.preventDefault();

    const newMedia = {
      ...formData,
      tags: tagsInput.split(",").map((t) => t.trim()).filter((t) => t !== ""),
    };

    axios
      .post("http://localhost:2000/api/multimedia", newMedia)
      .then((res) => {
        setMedia((prev) => [...prev, res.data]);
        setFormData({
          title: "",
          type: "video",
          url: "",
          tags: [],
          transcript: "",
        });
        setTagsInput("");
        setShowForm(false); // hide form after submit
      })
      .catch((err) => console.error("❌ Post error:", err));
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif", background: "#f5f5f5" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>📺 Multimedia Dashboard</h2>

      {/* Toggle Button */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            backgroundColor: showForm ? "#dc3545" : "#28a745",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {showForm ? "✖️ Close Form" : "➕ Add Multimedia"}
        </button>
      </div>

      {/* Conditional Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            marginBottom: "40px",
            maxWidth: "600px",
            marginInline: "auto",
          }}
        >
          <h3 style={{ marginBottom: "15px" }}>Add New Media</h3>

          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Type</label>
            <select name="type" value={formData.type} onChange={handleChange} style={inputStyle}>
              <option value="video">Video</option>
              <option value="image">Image</option>
            </select>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>URL</label>
            <input
              type="text"
              name="url"
              value={formData.url}
              onChange={handleChange}
              required
              style={inputStyle}
              placeholder="Use a direct link to a video/image"
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Tags (comma separated)</label>
            <input
              type="text"
              value={tagsInput}
              onChange={handleTags}
              placeholder="e.g. tutorial, react"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label style={labelStyle}>Transcript</label>
            <textarea
              name="transcript"
              value={formData.transcript}
              onChange={handleChange}
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            ✅ Submit
          </button>
        </form>
      )}

      {/* Media Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {media.map((item) => (
          <div
            key={item._id}
            style={{
              backgroundColor: "#fff",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "15px" }}>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "10px" }}>{item.title}</h3>

              {/* Handle video or image */}
              {item.type === "video" ? (
                <video
                  width="100%"
                  height="auto"
                  controls
                  style={{ borderRadius: "5px", background: "#000" }}
                  src={item.url}
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  src={item.url}
                  alt={item.title}
                  style={{ width: "100%", borderRadius: "5px" }}
                />
              )}

              <p style={{ marginTop: "10px", fontSize: "0.9rem", color: "#555" }}>
                <strong>Tags:</strong> {item.tags?.join(", ") || "None"}
              </p>

              {item.transcript && (
                <details style={{ marginTop: "8px", fontSize: "0.9rem" }}>
                  <summary style={{ cursor: "pointer", color: "#007bff" }}>Transcript</summary>
                  <p style={{ whiteSpace: "pre-wrap", marginTop: "5px" }}>{item.transcript}</p>
                </details>
              )}

              <p style={{ marginTop: "10px", color: "#888", fontSize: "0.85rem" }}>
                ⭐ {item.rating_avg?.toFixed(1) || "0.0"} / 5 ({item.rating_count || 0} ratings)
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Shared styles
const labelStyle = {
  display: "block",
  marginBottom: "5px",
  fontWeight: "bold",
  color: "#333",
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  fontSize: "1rem",
};

export default Multimedia;

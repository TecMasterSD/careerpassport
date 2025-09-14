import React, { useEffect, useState } from "react";
import axios from "axios";

const SuccessStories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:2000/api/success-stories")
      .then(res => {
        setStories(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Success Stories</h2>
      {stories.map(story => (
        <div key={story._id} style={{ marginBottom: "15px" }}>
          <h4>{story.name}</h4>
          <p>{story.story}</p>
        </div>
      ))}
    </div>
  );
};

export default SuccessStories;

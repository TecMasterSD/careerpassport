import React, { useEffect, useState } from "react";
import axios from "axios";

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:2000/api/resources")
      .then(res => {
        setResources(res.data);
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
      <h2>Resources</h2>
      <ul>
        {resources.map(resItem => (
          <li key={resItem._id}>
            <a href={resItem.link} target="_blank" rel="noopener noreferrer">{resItem.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Resources;

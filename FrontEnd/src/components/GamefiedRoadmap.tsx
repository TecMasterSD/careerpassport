import React, { useEffect, useState } from "react";
import axios from "axios";

type Level = {
  title: string;
  xp: number;
  completed?: boolean;
};

type CareerPath = {
  _id?: string;
  title: string;
  description: string;
  domain?: string;
  required_skills?: string[] | string;
  education_path?: string;
  expected_salary?: number | string;
  levels: Level[];
};

export function GamefiedRoadmap() {
  const [careerPaths, setCareerPaths] = useState<CareerPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/career");
        const data = Array.isArray(res.data) ? res.data : Object.values(res.data);
        setCareerPaths(data);
      } catch (err: any) {
        console.error("Failed to fetch careers:", err);
        setError("Failed to load careers");
      } finally {
        setLoading(false);
      }
    };
    fetchCareers();
  }, []);

  if (loading) return <p>⏳ Loading career paths...</p>;
  if (error) return <p>⚠️ {error}</p>;

  return (
    <div className="p-8 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        🎯 Gamified Career Roadmap
      </h2>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {careerPaths.map((path, idx) => (
          <article
            key={path._id ?? idx}
            className="bg-white border border-gray-100 rounded-4xl shadow-lg p-8 
                       hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-2xl font-bold text-blue-600 mb-2">{path.title}</h3>
            <p className="text-gray-600 mb-3">{path.description}</p>

            <p className="text-gray-700 mb-1">
              <span className="font-semibold">Domain:</span> {path.domain ?? "-"}
            </p>

            <p className="text-gray-700 mb-1">
              <span className="font-semibold">Required Skills:</span>{" "}
              {typeof path.required_skills === "string"
                ? path.required_skills
                : path.required_skills?.join(", ") ?? "-"}
            </p>

            <p className="text-gray-700 mb-1">
              <span className="font-semibold">Education Path:</span> {path.education_path ?? "-"}
            </p>

            <p className="text-green-600 font-semibold mb-4">
              💰 {path.expected_salary ? `${Number(path.expected_salary).toLocaleString()} PKR` : "-"}
            </p>

            {/* Levels */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Levels:</h4>
              <ul className="ml-4 mt-2 list-disc space-y-1">
                {path.levels?.map((level, i) => (
                  <li
                    key={i}
                    className="cursor-pointer hover:text-blue-600 transition-colors"
                    onClick={() => setSelectedLevel(level)}
                  >
                    {level.title} – {level.xp} XP
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Modal for selected level */}
      {selectedLevel && (
        <div className="fixed inset-0 flex items-center justify-center">
          <div className="bg-white p-8 rounded-4xl max-w-md shadow-2xl border border-gray-200">
            <h3 className="text-xl font-bold mb-2">{selectedLevel.title}</h3>
            <p className="mb-4">XP: {selectedLevel.xp}</p>
            <button
              onClick={() => setSelectedLevel(null)}
              className="bg-blue-600 text-white px-5 py-2 rounded-2xl hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

  import React, { useEffect, useState } from "react";
  import axios from "axios";
  import { Trash2, User, MessageCircle, Home, LogOut, Briefcase, Film, BookOpen, Layers ,Edit} from "lucide-react";
  import { useNavigate } from "react-router-dom";

  // ---------------------- Types ----------------------
  interface UserType {
    _id: string;
    name: string;
    email: string;
    createdAt: string;
    role: string;
  }

  interface Feedback {
    _id: string;
    user_id: string;
    category: string;
    message: string;
    status: string;
    rating: number;
    submitted_at: Date;
  }

  interface Career {
    _id: string;
    title: string;
    description: string;
    location: string;
    createdAt: string;
  }
  interface Multimedia {
    _id: string;
    title: string;
    type: string;
    url: string;
    createdAt: string;
  }

  interface SuccessStory {
    _id: string;
    title: string;
    description: string;
    author: string;
    createdAt: string;
  }
  interface Internship {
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
  }
  // ---------------------- Component ----------------------
  const AdminPanel: React.FC = () => {
    const [users, setUsers] = useState<UserType[]>([]);
    const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
    const [careers, setCareers] = useState<Career[]>([]);
    const [multimedia, setMultimedia] = useState<Multimedia[]>([]);
    const [successStories, setSuccessStories] = useState<SuccessStory[]>([]);
      const [internships, setInternships] = useState<Internship[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [activeTab, setActiveTab] = useState<"dashboard" | "users" | "feedback" | "careers" | "successStories" | "multimedia" | "internships">("dashboard");

    const navigate = useNavigate();
    const token = localStorage.getItem("authToken");
    const [editingInternship, setEditingInternship] = useState<Internship | null>(null);
    const [internshipForm, setInternshipForm] = useState<Partial<Internship>>({
      title: "",
      company: "",
      description: "",
      location: "",
      duration: "",
      stipend: "",
      skills: [],
      level: "Beginner",
      employeeCount: "",
      completed: false,
    });
  const fetchInternships = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/internships", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setInternships(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch internships");
      }
    };
    // ---------------------- CRUD for internships ----------------------
    const createInternship = async () => {
      try {
        await axios.post("http://localhost:2000/api/internships", internshipForm, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchInternships();
        resetForm();
      } catch (err) {
        console.error(err);
        alert("Failed to create internship");
      }
    };
    const updateInternship = async (id: string) => {
      try {
        await axios.put(`http://localhost:2000/api/internships/${id}`, internshipForm, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchInternships();
        resetForm();
      } catch (err) {
        console.error(err);
        alert("Failed to update internship");
      }
    };
    const deleteInternship = async (id: string) => {
      if (!confirm("Are you sure you want to delete this internship?")) return;
      try {
        await axios.delete(`http://localhost:2000/api/internships/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setInternships(internships.filter((i) => i._id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete internship");
      }
    };
    const resetForm = () => {
      setEditingInternship(null);
      setInternshipForm({
        title: "",
        company: "",
        description: "",
        location: "",
        duration: "",
        stipend: "",
        skills: [],
        level: "Beginner",
        employeeCount: "",
        completed: false,
      });
    };
    // ---------------------- Fetch Users ----------------------
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/user", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch users");
      }
    };

    // ---------------------- Fetch Feedbacks ----------------------
    const fetchFeedbacks = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/feedback", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFeedbacks(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch feedbacks");
      }
    };

    // ---------------------- Fetch Careers ----------------------
    const fetchCareers = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/career", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCareers(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch careers");
      }
    };

    // ---------------------- Delete User ----------------------
    const deleteUser = async (id: string) => {
      try {
        await axios.delete(`http://localhost:2000/api/user/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(users.filter((u) => u._id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete user");
      }
    };

    // ---------------------- Delete Feedback ----------------------
    const deleteFeedback = async (id: string) => {
      try {
        await axios.delete(`http://localhost:2000/api/feedback/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFeedbacks(feedbacks.filter((f) => f._id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete feedback");
      }
    };

    // ---------------------- Delete Career ----------------------
    const deleteCareer = async (id: string) => {
      try {
        await axios.delete(`http://localhost:2000/api/career/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCareers(careers.filter((c) => c._id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete career");
      }
    };
    // ---------------------- Fetch Multimedia ----------------------
    const fetchMultimedia = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/multimedia", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMultimedia(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch multimedia");
      }
    };
      // ---------------------- Fetch Success Stories ----------------------
    const fetchSuccessStories = async () => {
      try {
        const res = await axios.get("http://localhost:2000/api/successStories", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSuccessStories(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch success stories");
      }
    };

  // ---------------------- Delete Multimedia ----------------------
    const deleteMultimedia = async (id: string) => {
      try {
        await axios.delete(`http://localhost:2000/api/multimedia/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMultimedia(multimedia.filter((m) => m._id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete multimedia");
      }
    };

    // ---------------------- Delete Success Story ----------------------
    const deleteSuccessStory = async (id: string) => {
      try {
        await axios.delete(`http://localhost:2000/api/successStories/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setSuccessStories(successStories.filter((s) => s._id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete success story");
      }
    };

    // ---------------------- Effect ----------------------
  // ---------------------- Effect ----------------------
    useEffect(() => {
      if (!token) {
        alert("⚠️ Please login first, no token found!");
        navigate("/login");
        return;
      }
      Promise.all([
        fetchUsers(),
        fetchFeedbacks(),
        fetchCareers(),
        fetchMultimedia(),
        fetchSuccessStories(),
        fetchInternships(),
      ]).finally(() => setLoading(false));
    }, [token, navigate]);

    if (loading) return <p className="p-4">⏳ Loading data...</p>;

    // ---------------------- JSX ----------------------
    return (
      <div className="flex min-h-screen bg-gray-100">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-md p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold mb-8">Admin Panel</h2>
            <nav className="space-y-4">
              <button onClick={() => setActiveTab("dashboard")}
                className={`flex items-center gap-2 ${activeTab === "dashboard" ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"}`}>
                <Home size={18} /> Dashboard
              </button>
              <button onClick={() => setActiveTab("users")}
                className={`flex items-center gap-2 ${activeTab === "users" ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"}`}>
                <User size={18} /> Users
              </button>
              <button onClick={() => setActiveTab("feedback")}
                className={`flex items-center gap-2 ${activeTab === "feedback" ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"}`}>
                <MessageCircle size={18} /> Feedback
              </button>
              <button onClick={() => setActiveTab("careers")} className={`flex items-center gap-2 ${activeTab === "careers" ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"}`}>
                <Briefcase size={18} /> Careers
              </button>
              <button onClick={() => setActiveTab("multimedia")} className={`flex items-center gap-2 ${activeTab === "multimedia" ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"}`}>
                <Film size={18} /> Multimedia
              </button>
              <button onClick={() => setActiveTab("successStories")} className={`flex items-center gap-2 ${activeTab === "successStories" ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"}`}>
                <BookOpen size={18} /> Success Stories
              </button>
                  <button onClick={() => setActiveTab("internships")} className={`flex items-center gap-2 ${activeTab === "internships" ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-600"}`}>
                <Layers size={18} /> Internships
              </button>
            </nav>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem("authToken");
              localStorage.removeItem("user");
              navigate("/login");
            }}
            className="flex items-center gap-2 text-red-600 hover:text-red-800 mt-8"
          >
            <LogOut size={18} /> Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 space-y-6">
          {error && <p className="text-red-500">{error}</p>}

          {/* Dashboard */}
          {activeTab === "dashboard" && (
            <section>
              <h2 className="text-2xl font-bold mb-4">📊 Dashboard</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white rounded-lg shadow flex flex-col items-center justify-center">
                  <User size={40} className="text-blue-600 mb-2" />
                  <p className="text-lg font-semibold">Total Users</p>
                  <p className="text-2xl font-bold">{users.length}</p>
                </div>

                <div className="p-6 bg-white rounded-lg shadow flex flex-col items-center justify-center">
                  <MessageCircle size={40} className="text-green-600 mb-2" />
                  <p className="text-lg font-semibold">Total Feedbacks</p>
                  <p className="text-2xl font-bold">{feedbacks.length}</p>
                </div>

                <div className="p-6 bg-white rounded-lg shadow flex flex-col items-center justify-center">
                  <Briefcase size={40} className="text-purple-600 mb-2" />
                  <p className="text-lg font-semibold">Total Careers</p>
                  <p className="text-2xl font-bold">{careers.length}</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow flex flex-col items-center justify-center">
                  <Film size={40} className="text-pink-600 mb-2" />
                  <p className="text-lg font-semibold">Total Multimedia</p>
                  <p className="text-2xl font-bold">{multimedia.length}</p>
                </div>
                <div className="p-6 bg-white rounded-lg shadow flex flex-col items-center justify-center">
                  <Layers size={40} className="text-pink-600 mb-2" />
                  <p className="text-lg font-semibold">Total Internship</p>
                  <p className="text-2xl font-bold">{internships.length}</p>
                </div>
              </div>
            </section>
          )}

          {/* Users */}
          {activeTab === "users" && (
            <section>
              <h2 className="text-2xl font-bold mb-4">👤 Users</h2>
              {users.length === 0 ? (
                <p>No users found.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {users.map((u) => (
                    <div key={u._id} className="p-4 border rounded-lg shadow flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold">{u.name}</h3>
                        <p>{u.email}</p>
                        <p className="text-sm text-gray-500">
                          Role: {u.role} | Joined: {new Date(u.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button onClick={() => deleteUser(u._id)} className="text-red-600 hover:text-red-800">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Feedback */}
          {activeTab === "feedback" && (
            <section>
              <h2 className="text-2xl font-bold mb-4">💬 Feedback</h2>
              {feedbacks.length === 0 ? (
                <p>No feedback available.</p>
              ) : (
                <div className="space-y-4">
                  {feedbacks.map((f) => (
                    <div key={f._id} className="p-4 border rounded-lg shadow flex justify-between items-center">
                      <div>
                        <p className="font-medium">{f.message}</p>
                        <p className="text-sm text-gray-500">
                          Category: {f.category} | Rating: {f.rating}
                        </p>
                        <p className="text-sm">
                          Status:{" "}
                          <span className={f.status === "resolved" ? "text-green-600" : "text-yellow-600"}>
                            {f.status}
                          </span>
                        </p>
                      </div>
                      <button onClick={() => deleteFeedback(f._id)} className="text-red-600 hover:text-red-800 ml-4">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Careers */}
          {activeTab === "careers" && (
            <section>
              <h2 className="text-2xl font-bold mb-4">💼 Careers</h2>
              {careers.length === 0 ? (
                <p>No career postings available.</p>
              ) : (
                <div className="space-y-4">
                  {careers.map((c) => (
                    <div key={c._id} className="p-4 border rounded-lg shadow flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold">{c.title}</h3>
                        <p>{c.description}</p>
                        <p className="text-sm text-gray-500">
                          Location: {c.location} | Posted: {new Date(c.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button onClick={() => deleteCareer(c._id)} className="text-red-600 hover:text-red-800">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
          {/* Success Stories */}
          {activeTab === "successStories" && (
            <section>
              <h2 className="text-2xl font-bold mb-4">🏆 Success Stories</h2>
              {successStories.length === 0 ? (
                <p>No success stories found.</p>
              ) : (
                <div className="space-y-4">
                  {successStories.map((s) => (
                    <div key={s._id} className="p-4 border rounded-lg shadow flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold">{s.title || "Untitled"}</h3>
                        <p className="text-sm text-gray-500">
                          Author: {s.author || "Anonymous"} | Posted: {new Date(s.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-gray-700">{s.description}</p>
                      </div>
                      <button onClick={() => deleteSuccessStory(s._id)} className="text-red-600 hover:text-red-800">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Multimedia */}
          {activeTab === "multimedia" && (
            <section>
              <h2 className="text-2xl font-bold mb-4">🎥 Multimedia</h2>
              {multimedia.length === 0 ? (
                <p>No multimedia found.</p>
              ) : (
                <div className="space-y-4">
                  {multimedia.map((m) => (
                    <div key={m._id} className="p-4 border rounded-lg shadow flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold">{m.title || "Untitled"}</h3>
                        <p className="text-sm text-gray-500">
                          Type: {m.type} | Posted: {new Date(m.createdAt).toLocaleDateString()}
                        </p>
                        <a href={m.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          View Multimedia
                        </a>
                      </div>
                      <button onClick={() => deleteMultimedia(m._id)} className="text-red-600 hover:text-red-800">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
          {/* Internship Management */}
          {activeTab === "internships" && (
            <section>
              <h2 className="text-2xl font-bold mb-4">🎓 Manage Internships</h2>

              {/* Form */}
              <div className="bg-white p-4 rounded shadow mb-4">
                <input
                  type="text"
                  placeholder="Title"
                  className="border p-2 w-full mb-2"
                  value={internshipForm.title || ""}
                  onChange={(e) => setInternshipForm({ ...internshipForm, title: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Company"
                  className="border p-2 w-full mb-2"
                  value={internshipForm.company || ""}
                  onChange={(e) => setInternshipForm({ ...internshipForm, company: e.target.value })}
                />
                <textarea
                  placeholder="Description"
                  className="border p-2 w-full mb-2"
                  value={internshipForm.description || ""}
                  onChange={(e) => setInternshipForm({ ...internshipForm, description: e.target.value })}
                />
                <button
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                  onClick={() =>
                    editingInternship ? updateInternship(editingInternship._id) : createInternship()
                  }
                >
                  {editingInternship ? "Update Internship" : "Create Internship"}
                </button>
                {editingInternship && (
                  <button
                    className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
              </div>
              {/* List */}
              <div className="space-y-3">
                {internships.length === 0 ? (
                  <p>No internships found.</p>
                ) : (
                  internships.map((i) => (
                    <div key={i._id} className="p-4 bg-white rounded shadow flex justify-between items-center">
                      <div>
                        <h3 className="font-bold">{i.title}</h3>
                        <p className="text-gray-500">{i.company} | {i.location}</p>
                      </div>
                      <div className="space-x-2">
                        <button onClick={() => { setEditingInternship(i); setInternshipForm(i); }} className="text-yellow-600 hover:text-yellow-800">
                          <Edit size={20} />
                        </button>
                        <button onClick={() => deleteInternship(i._id)} className="text-red-600 hover:text-red-800">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          )}
        </main>
      </div>
    );
  };

  export default AdminPanel;

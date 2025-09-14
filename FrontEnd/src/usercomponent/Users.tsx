import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Briefcase, Video, Trash2, Edit2 } from 'lucide-react';

const API_URL = 'http://localhost:2000/api/career';
const MULTIMEDIA_API = 'http://localhost:2000/api/multimedia'; // Multimedia backend

const UserProfile: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'profile' | 'career' | 'multimedia'>('career');

  // Career state
  const [careerData, setCareerData] = useState({ position: '', company: '', years: '', summary: '' });
  const [careers, setCareers] = useState<any[]>([]);
  const [editingCareerId, setEditingCareerId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Multimedia state
  const [profilePic, setProfilePic] = useState<File | null>(null);
  const [videos, setVideos] = useState<FileList | null>(null);

  // Fetch careers
  const fetchCareers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setCareers(res.data);
    } catch (error) {
      console.error('Error fetching careers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  // Career form handlers
  const handleCareerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCareerData({ ...careerData, [e.target.name]: e.target.value });
  };

  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerData.position || !careerData.company || !careerData.years || !careerData.summary) {
      alert('Please fill all fields');
      return;
    }
    try {
      if (editingCareerId) {
        await axios.put(`${API_URL}/${editingCareerId}`, careerData);
        setEditingCareerId(null);
      } else {
        await axios.post(API_URL, careerData);
      }
      setCareerData({ position: '', company: '', years: '', summary: '' });
      fetchCareers();
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.error || 'Something went wrong');
    }
  };

  const handleEditCareer = (career: any) => {
    setCareerData({ ...career });
    setEditingCareerId(career._id);
  };

  const handleDeleteCareer = async (id: string) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchCareers();
    } catch (error) {
      console.error(error);
      alert('Error deleting career');
    }
  };

  // Multimedia form submission
  const handleMultimediaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profilePic && !videos) {
      alert('Select files to upload');
      return;
    }
    const formData = new FormData();
    if (profilePic) formData.append('profilePic', profilePic);
    if (videos) Array.from(videos).forEach((v) => formData.append('videos', v));

    try {
      await axios.post(MULTIMEDIA_API, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      alert('Files uploaded successfully!');
      setProfilePic(null);
      setVideos(null);
    } catch (error) {
      console.error(error);
      alert('Error uploading files');
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">Career Passport</h2>
        <nav className="space-y-4">
          <button
            onClick={() => setActiveSection('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-lg transition ${
              activeSection === 'profile' ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <User size={20} /> Profile
          </button>
          <button
            onClick={() => setActiveSection('career')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-lg transition ${
              activeSection === 'career' ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Briefcase size={20} /> Career
          </button>
          <button
            onClick={() => setActiveSection('multimedia')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-lg transition ${
              activeSection === 'multimedia' ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Video size={20} /> Multimedia
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Profile */}
        {activeSection === 'profile' && (
          <section>
            <h2 className="text-3xl font-bold text-blue-600 mb-4">Profile Information</h2>
            <p className="text-gray-700">User profile information goes here.</p>
          </section>
        )}

        {/* Career */}
        {activeSection === 'career' && (
          <section>
            <h2 className="text-3xl font-bold text-blue-600 mb-6">
              {editingCareerId ? 'Update Career Information' : 'Add Career Information'}
            </h2>
            <form onSubmit={handleCareerSubmit} className="bg-white rounded-lg shadow p-6 max-w-xl mb-8">
              <div className="mb-4">
                <label className="font-semibold">Position</label>
                <input
                  type="text"
                  name="position"
                  value={careerData.position}
                  onChange={handleCareerChange}
                  className="mt-1 w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="font-semibold">Company</label>
                <input
                  type="text"
                  name="company"
                  value={careerData.company}
                  onChange={handleCareerChange}
                  className="mt-1 w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="font-semibold">Years</label>
                <input
                  type="number"
                  name="years"
                  value={careerData.years}
                  onChange={handleCareerChange}
                  min={0}
                  className="mt-1 w-full p-3 border rounded-lg"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="font-semibold">Summary</label>
                <textarea
                  name="summary"
                  value={careerData.summary}
                  onChange={handleCareerChange}
                  rows={4}
                  className="mt-1 w-full p-3 border rounded-lg resize-y"
                  required
                />
              </div>
              <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold">
                {editingCareerId ? 'Update Career' : 'Add Career'}
              </button>
            </form>

            <h3 className="text-2xl font-bold text-blue-600 mb-4">Your Careers</h3>
            {loading ? (
              <p>Loading careers...</p>
            ) : careers.length === 0 ? (
              <p>No career data added yet.</p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {careers.map((career) => (
                  <div key={career._id} className="bg-white border rounded-lg p-4 shadow-sm">
                    <h4 className="text-lg font-bold">{career.position}</h4>
                    <p>{career.company} - {career.years} years</p>
                    <p className="mt-2 text-sm">{career.summary}</p>
                    <div className="flex gap-3 mt-4">
                      <button onClick={() => handleEditCareer(career)} className="flex-1 py-2 bg-yellow-400 text-white rounded-lg flex items-center justify-center gap-1">
                        <Edit2 size={16} /> Edit
                      </button>
                      <button onClick={() => handleDeleteCareer(career._id)} className="flex-1 py-2 bg-red-500 text-white rounded-lg flex items-center justify-center gap-1">
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Multimedia */}
        {activeSection === 'multimedia' && (
          <section>
            <h2 className="text-3xl font-bold text-blue-600 mb-6">Upload Multimedia</h2>
            <form onSubmit={handleMultimediaSubmit} className="bg-white rounded-lg shadow p-6 max-w-xl">
              <div className="mb-4">
                <label className="font-semibold">Profile Picture</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProfilePic(e.target.files?.[0] || null)}
                  className="mt-1 w-full p-3 border rounded-lg"
                />
              </div>
              <div className="mb-4">
                <label className="font-semibold">Videos</label>
                <input
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={(e) => setVideos(e.target.files)}
                  className="mt-1 w-full p-3 border rounded-lg"
                />
              </div>
              <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold">
                Upload Files
              </button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
};

export default UserProfile;

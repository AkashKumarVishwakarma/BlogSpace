
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const CreateBlog = () => {
  const [formData, setFormData] = useState({
    title: "",
    category: "Technology",
    content: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await api.post("/blog", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Blog creation failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 pt-5 pb-6">
      <h1 className="mb-4 text-3xl font-bold text-slate-800">
        Create New Blog
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-2 block font-medium text-slate-700">
            Blog Title
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter blog title"
            required
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-700 outline-none transition focus:border-[#397C78] focus:ring-2 focus:ring-[#397C78]/15"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium text-slate-700">
            Category
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-700 outline-none transition focus:border-[#397C78] focus:ring-2 focus:ring-[#397C78]/15"
          >
            <option value="Technology">Technology</option>
            <option value="Programming">Programming</option>
            <option value="Education">Education</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="General">General</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block font-medium text-slate-700">
            Blog Content
          </label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="Write your blog..."
            required
            rows="7"
            className="w-full resize-y rounded-lg border border-slate-300 bg-white p-3 text-slate-700 outline-none transition focus:border-[#397C78] focus:ring-2 focus:ring-[#397C78]/15"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-[#263746] px-6 py-3 font-medium text-white transition hover:bg-[#397C78] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Publishing..." : "Publish Blog"}
        </button>
      </form>
    </div>
  );
};

export default CreateBlog;

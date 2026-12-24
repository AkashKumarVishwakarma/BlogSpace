
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "General",
    content: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing blog
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blog/${id}`);

        const blog = response.data.blog;

        setFormData({
          title: blog.title,
          category: blog.category,
          content: blog.content,
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to fetch blog"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Update blog
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      await api.patch(`/blog/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/my-blogs");
    } catch (err) {
      setError(
        err.response?.data?.message || "Blog update failed"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-6 pt-5 pb-6">
        {/* Heading skeleton */}
        <div className="mb-6 h-9 w-40 animate-pulse rounded-lg bg-slate-200" />

        {/* Form skeleton */}
        <div className="space-y-4">
          {/* Title field */}
          <div>
            <div className="mb-2 h-5 w-24 animate-pulse rounded bg-slate-200" />
            <div className="h-12 w-full animate-pulse rounded-lg bg-slate-200" />
          </div>

          {/* Category field */}
          <div>
            <div className="mb-2 h-5 w-20 animate-pulse rounded bg-slate-200" />
            <div className="h-12 w-full animate-pulse rounded-lg bg-slate-200" />
          </div>

          {/* Content field */}
          <div>
            <div className="mb-2 h-5 w-28 animate-pulse rounded bg-slate-200" />
            <div className="h-48 w-full animate-pulse rounded-lg bg-slate-200" />
          </div>

          {/* Button skeleton */}
          <div className="h-12 w-32 animate-pulse rounded-lg bg-[#263746]/20" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 pt-5 pb-6">
      <h1 className="mb-4 text-3xl font-bold text-slate-800">
        Edit Blog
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
          disabled={saving}
          className="rounded-lg bg-[#263746] px-6 py-3 font-medium text-white transition hover:bg-[#397C78] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Updating..." : "Update Blog"}
        </button>
      </form>
    </div>
  );
};

export default EditBlog;

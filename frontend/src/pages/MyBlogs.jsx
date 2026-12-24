
import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

const MyBlogs = () => {
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/blog/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMyBlogs((prevBlogs) =>
        prevBlogs.filter((blog) => blog._id !== id)
      );

    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to delete blog."
      );
    }
  };

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/blog/my-blogs", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setMyBlogs(response.data.myBlogs || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to fetch your blogs."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyBlogs();
  }, []);


  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 h-9 w-40 animate-pulse rounded-lg bg-slate-200" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <article
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="h-4 w-20 animate-pulse rounded bg-[#397C78]/20" />

              <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-slate-200" />

              <div className="mt-6 space-y-3">
                <div className="h-3 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-3 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200" />
              </div>

              <div className="mt-6 flex gap-3">
                <div className="h-9 w-9 animate-pulse rounded-lg bg-slate-200" />
                <div className="h-9 w-9 animate-pulse rounded-lg bg-slate-200" />
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }


  if (error) {
    return <p className="mt-10 text-center text-red-500">{error}</p>;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-8 text-3xl font-bold">My Blogs</h1>

      {myBlogs.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">

          <h2 className="text-xl font-semibold text-slate-800">
            No Blogs Yet
          </h2>

          <p className="mt-2 max-w-md text-sm text-slate-500">
            You haven't published any blogs yet. Start sharing your ideas and stories with the world.
          </p>

          <Link
            to="/create-blog"
            className="mt-6 rounded-lg bg-[#263746] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#397C78]"
          >
            Create Your First Blog
          </Link>

        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {myBlogs.map((blog) => (
            <article
              key={blog._id}
              className="rounded-xl border p-6 shadow hover:shadow-lg transition"
            >
              <span className="text-sm text-blue-600">
                {blog.category}
              </span>

              <h2 className="mt-2 text-xl font-bold">
                {blog.title}
              </h2>

              <p className="mt-3 text-gray-600">
                {blog.content.length > 120
                  ? blog.content.slice(0, 120) + "..."
                  : blog.content}
              </p>
              <div className="mt-5 flex items-center gap-3">
                {/* Edit Icon */}
                <Link
                  to={`/edit-blog/${blog._id}`}
                  aria-label="Edit blog"
                  title="Edit Blog"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#397C78]/30 text-[#397C78] transition hover:bg-[#397C78] hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" />
                  </svg>
                </Link>

                {/* Delete Icon */}
                <button
                  onClick={() => handleDelete(blog._id)}
                  aria-label="Delete blog"
                  title="Delete Blog"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 text-red-600 transition hover:bg-red-600 hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="m19 6-1 14H6L5 6" />
                    <path d="M10 11v5M14 11v5" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBlogs;

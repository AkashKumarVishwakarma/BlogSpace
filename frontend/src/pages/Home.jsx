
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";


const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const blogsPerPage = 6;

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get("/blog");
        setBlogs(response.data.blogs || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load blogs"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      blog.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
  const totalPages = Math.ceil(
    filteredBlogs.length / blogsPerPage
  );

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

  const currentBlogs = filteredBlogs.slice(
    indexOfFirstBlog,
    indexOfLastBlog
  );
  const categories = [
    "All",
    ...new Set(blogs.map((blog) => blog.category)),
  ];


  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10">

        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row">
          <div className="space-y-3">
            <div className="h-9 w-48 animate-pulse rounded-lg bg-slate-200" />
            <div className="h-4 w-72 max-w-full animate-pulse rounded bg-slate-200" />
          </div>

          <div className="h-12 w-full animate-pulse rounded-lg bg-slate-200 md:max-w-xl" />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <article
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="h-4 w-20 animate-pulse rounded bg-[#397C78]/20" />

              <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-slate-200" />

              <div className="mt-4 h-3 w-32 animate-pulse rounded bg-slate-200" />

              <div className="mt-6 space-y-3">
                <div className="h-3 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-3 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200" />
              </div>

              <div className="mt-6 h-4 w-24 animate-pulse rounded bg-[#397C78]/20" />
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
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Explore Blogs
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Discover ideas, stories and knowledge from different writers.
          </p>
        </div>

        <div className="flex w-full items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 md:max-w-xl">

          <input
            type="text"
            placeholder="Search blogs..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none"
          />

          <span className="text-slate-300">|</span>

          {/* Category filter icon will go here */}
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-blue-500 transition hover:bg-blue-700">

            {/* Filter Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none"
            >
              <path d="M4 7h16" />
              <path d="M7 12h10" />
              <path d="M10 17h4" />
            </svg>

            {/* Category Dropdown */}
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Filter by category"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            >
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                  className="bg-slate-800 text-white"
                >
                  {category}
                </option>
              ))}
            </select>

          </div>

        </div>

      </div>



      {filteredBlogs.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">

          <h2 className="text-xl font-semibold text-slate-800">
            {searchTerm || selectedCategory !== "All"
              ? "No Matching Blogs Found"
              : "No Blogs Available Yet"}
          </h2>

          <p className="mt-2 max-w-md text-sm text-slate-500">
            {searchTerm || selectedCategory !== "All"
              ? "We couldn't find any blogs matching your search or selected category. Try changing your filters."
              : "There are no published blogs yet. Check back later for new stories."}
          </p>

          {(searchTerm || selectedCategory !== "All") && (
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
                setCurrentPage(1);
              }}
              className="mt-6 rounded-lg bg-[#263746] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#397C78]"
            >
              Clear Search & Filters
            </button>
          )}

        </div>
      ) : (

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {currentBlogs.map((blog) => (
            <article
              key={blog._id}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <span className="text-sm text-blue-600">
                {blog.category}
              </span>

              <h2 className="mt-2 text-xl font-semibold text-gray-800">
                {blog.title}
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                By {blog.author?.username || "Unknown"}
              </p>

              <p className="mt-4 text-gray-600">
                {blog.content.length > 120
                  ? blog.content.slice(0, 120) + "..."
                  : blog.content}
              </p>
              <Link
                to={`/blog/${blog._id}`}
                className="mt-4 inline-block text-sm font-semibold text-blue-700 hover:underline"
              >
                Read More →
              </Link>
            </article>
          ))}
        </div>



      )}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-3">

          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index + 1)}
              className={`rounded-lg px-4 py-2 ${currentPage === index + 1
                ? "bg-blue-600 text-white"
                : "border hover:bg-gray-100"
                }`}
            >
              {index + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
            className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>

        </div>
      )}
    </div>
  );
};

export default Home;

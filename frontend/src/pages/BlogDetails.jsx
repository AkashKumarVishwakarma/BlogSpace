
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

const BlogDetails = () => {
    const { id } = useParams();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogDetails = async () => {
            try {
                const response = await api.get(`/blog/${id}`);
                setBlog(response.data.blog);
            } catch (error) {
                setError(
                    error.response?.data?.message || "Unable to fetch blog details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBlogDetails();
    }, [id]);

    if (loading) {
        return (
            <div className="mx-auto max-w-4xl px-6 py-8">
                {/* Back link skeleton */}
                <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />

                {/* Blog article skeleton */}
                <article className="mt-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

                    {/* Category */}
                    <div className="h-7 w-24 animate-pulse rounded-md bg-[#397C78]/15" />

                    {/* Blog title */}
                    <div className="mt-5 space-y-3">
                        <div className="h-8 w-3/4 animate-pulse rounded bg-slate-200" />
                        <div className="h-8 w-1/2 animate-pulse rounded bg-slate-200" />
                    </div>

                    {/* Author and date */}
                    <div className="mt-5 flex flex-wrap gap-4 border-b border-slate-200 pb-5">
                        <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
                    </div>

                    {/* Blog content */}
                    <div className="mt-8 space-y-4">
                        <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-5/6 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-4/5 animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                        <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
                    </div>

                </article>
            </div>
        );
    }

    if (error) {
        return (
            <p className="mt-10 text-center text-red-600">
                {error}
            </p>
        );
    }

    if (!blog) {
        return (
            <p className="mt-10 text-center text-slate-500">
                Blog not found.
            </p>
        );
    }

    return (
        <div className="mx-auto max-w-4xl px-6 py-8">

            <Link
                to="/"
                className="text-sm font-medium text-[#397C78] transition hover:text-[#263746] hover:underline"
            >
                ← Back to Home
            </Link>

            <article className="mt-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

                <span className="inline-block rounded-md bg-[#397C78]/10 px-3 py-1 text-sm font-medium text-[#397C78]">
                    {blog.category}
                </span>

                <h1 className="mt-4 text-2xl font-bold leading-tight text-[#263746] sm:text-3xl">
                    {blog.title}
                </h1>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 pb-5 text-sm text-slate-500">
                    <p>
                        By{" "}
                        <span className="font-semibold text-slate-700">
                            {blog.author?.username || "Unknown Author"}
                        </span>
                    </p>

                    <span className="hidden text-slate-300 sm:inline">|</span>

                    <p>
                        Published on:{" "}
                        {new Date(blog.createdAt).toLocaleDateString()}
                    </p>
                </div>

                <p className="mt-7 whitespace-pre-wrap break-words text-base leading-8 text-slate-700">
                    {blog.content}
                </p>

            </article>
        </div>
    );
};

export default BlogDetails;

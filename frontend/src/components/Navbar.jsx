import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-slate-800"
        >
          Blog<span className="text-teal-700">Space</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-3 ml-6 sm:gap-4 md:gap-6">

          <Link
            to="/"
            className="hidden text-sm font-medium text-slate-600 transition hover:text-teal-700 md:block"
          >
            Home
          </Link>

          {user ? (
            <>
              <Link
                to="/create-blog"
                className="text-sm font-medium text-slate-600 transition hover:text-teal-700"
              >
                Create Blog
              </Link>

              <Link
                to="/my-blogs"
                className="text-sm font-medium text-slate-600 transition hover:text-teal-700"
              >
                My Blogs
              </Link>

              <span className="border-l border-slate-200 pl-5 text-sm text-slate-600">
                Hi, <span className="font-semibold text-slate-800">{user.username}</span>
              </span>

              <button
                onClick={handleLogout}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-600 transition hover:text-teal-700"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-800"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
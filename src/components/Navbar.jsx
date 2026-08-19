import { Link, NavLink } from "react-router-dom";

function Navbar({ savedJobs = [] }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-600 to-orange-400 text-lg font-extrabold text-white shadow-lg shadow-pink-200/40">
            J
          </div>

          <div>
            <span className="text-lg font-extrabold tracking-tight text-gray-900">
              Job<span className="text-pink-600">Finder</span>
            </span>

            <p className="hidden text-[10px] font-medium uppercase tracking-widest text-gray-400 sm:block">
              Find your next opportunity
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-1 rounded-2xl border border-gray-100 bg-gray-50/80 p-1">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-white text-pink-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              `rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-white text-pink-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`
            }
          >
            Jobs
          </NavLink>

          <NavLink
            to="/saved"
            className={({ isActive }) =>
              `relative rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-white text-pink-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-900"
              }`
            }
          >
            <span className="hidden sm:inline">Saved Jobs</span>
            <span className="sm:hidden">Saved</span>

            {savedJobs.length > 0 && (
              <span className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-pink-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {savedJobs.length}
              </span>
            )}
          </NavLink>

        </nav>

        <Link
          to="/jobs"
          className="hidden rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-600 sm:block"
        >
          Find Jobs →
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
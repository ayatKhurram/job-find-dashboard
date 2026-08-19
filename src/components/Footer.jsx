import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

          <div>
            <Link
              to="/"
              className="text-xl font-extrabold tracking-tight text-gray-900"
            >
              Job<span className="text-pink-600">Finder</span>
            </Link>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              A simple and modern platform to discover meaningful career
              opportunities.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm font-medium text-gray-500">
            <Link
              to="/"
              className="transition hover:text-pink-600"
            >
              Home
            </Link>

            <Link
              to="/jobs"
              className="transition hover:text-pink-600"
            >
              Jobs
            </Link>

            <Link
              to="/saved"
              className="transition hover:text-pink-600"
            >
              Saved Jobs
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-100 pt-6 text-center text-xs text-gray-400">
          © 2026 JobFinder. Built with React & Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
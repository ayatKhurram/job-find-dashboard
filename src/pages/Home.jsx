import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import jobs from "../data/jobs";
import JobCard from "../components/JobCard";

function Home({ savedJobs = [], toggleSaveJob }) {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const featuredJobs = jobs.slice(0, 6);

  const handleSearch = (e) => {
    e.preventDefault();

    const search = searchTerm.trim();

    if (search) {
      navigate(`/jobs?search=${encodeURIComponent(search)}`);
    } else {
      navigate("/jobs");
    }
  };

  return (
    <div className="min-h-screen">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden px-5 pb-16 pt-16 lg:px-8 lg:pb-24 lg:pt-24">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-pink-100/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <div className="mx-auto max-w-4xl text-center">

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white/80 px-4 py-2 text-xs font-bold text-pink-600 shadow-sm backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-pink-500" />
              Find your next opportunity
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-7xl">
              Find a job that
              <span className="block bg-gradient-to-r from-pink-600 via-rose-500 to-orange-400 bg-clip-text text-transparent">
                fits your future.
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-500 sm:text-lg">
              Discover exciting opportunities from companies looking for
              talented people like you. Search, explore, and save the jobs
              you love.
            </p>

            {/* Search Box */}
            <form
              onSubmit={handleSearch}
              className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white bg-white/90 p-2 shadow-[0_20px_60px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:rounded-3xl sm:p-3"
            >
              <div className="flex flex-col gap-2 sm:flex-row">

                {/* Search Input */}
                <div className="flex flex-1 items-center rounded-xl bg-gray-50 px-4 sm:rounded-2xl">
                  <span className="mr-3 text-lg">
                    🔍
                  </span>

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Job title, company or skill..."
                    className="w-full bg-transparent py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 sm:py-3.5"
                  />
                </div>

                {/* Search Button */}
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-pink-600 to-orange-400 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-200/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:rounded-2xl"
                >
                  Search Jobs
                </button>
              </div>
            </form>

            {/* Quick Search */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-gray-500">
              <span className="mr-1 font-medium">
                Popular:
              </span>

              {["React", "UI/UX", "Marketing", "Node.js"].map(
                (keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    onClick={() => {
                      setSearchTerm(keyword);
                      navigate(
                        `/jobs?search=${encodeURIComponent(keyword)}`
                      );
                    }}
                    className="rounded-full border border-gray-200 bg-white/70 px-3 py-1.5 font-medium transition hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600"
                  >
                    {keyword}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">

            <div className="rounded-2xl border border-white bg-white/70 p-4 text-center shadow-sm backdrop-blur-xl">
              <p className="text-2xl font-extrabold text-gray-900">
                10+
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Open Jobs
              </p>
            </div>

            <div className="rounded-2xl border border-white bg-white/70 p-4 text-center shadow-sm backdrop-blur-xl">
              <p className="text-2xl font-extrabold text-gray-900">
                8+
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Companies
              </p>
            </div>

            <div className="rounded-2xl border border-white bg-white/70 p-4 text-center shadow-sm backdrop-blur-xl">
              <p className="text-2xl font-extrabold text-gray-900">
                4
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Locations
              </p>
            </div>

            <div className="rounded-2xl border border-white bg-white/70 p-4 text-center shadow-sm backdrop-blur-xl">
              <p className="text-2xl font-extrabold text-gray-900">
                100%
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Free to Explore
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= FEATURED JOBS ================= */}
      <section className="px-5 py-16 lg:px-8 lg:py-20">

        <div className="mx-auto max-w-7xl">

          {/* Section Header */}
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-pink-600">
                Opportunities
              </p>

              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                Featured Jobs
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
                Explore some of the latest opportunities available on
                JobFinder.
              </p>
            </div>

            <Link
              to="/jobs"
              className="inline-flex w-fit items-center rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 transition-all duration-300 hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600"
            >
              View All Jobs →
            </Link>

          </div>

          {/* Job Cards */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                savedJobs={savedJobs}
                toggleSaveJob={toggleSaveJob}
              />
            ))}
          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-5 pb-16 lg:px-8 lg:pb-24">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 px-6 py-12 shadow-2xl sm:px-10 lg:px-14 lg:py-16">

          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-pink-500/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-orange-400/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

            <div className="max-w-2xl">

              <p className="text-sm font-bold uppercase tracking-widest text-pink-400">
                Start your journey
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to find your next job?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
                Browse available opportunities and find a role that matches
                your skills, interests, and career goals.
              </p>

            </div>

            <Link
              to="/jobs"
              className="shrink-0 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-gray-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-50"
            >
              Explore Jobs →
            </Link>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
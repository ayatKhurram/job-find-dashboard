import { useState } from "react";
import jobs from "../data/jobs";
import JobCard from "../components/JobCard";

function Jobs({ savedJobs, toggleSaveJob }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredJobs = jobs.filter((job) => {
    const search = searchTerm.toLowerCase();

    return (
      job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search) ||
      job.skills.some((skill) => skill.toLowerCase().includes(search))
    );
  });

  return (
    <div className="min-h-screen px-5 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-pink-600">
            Explore opportunities
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Find your next job
          </h1>

          <p className="mt-3 max-w-2xl text-gray-500">
            Search through available opportunities and discover a role that
            matches your skills and career goals.
          </p>
        </div>

        {/* Search & Filter Area */}
        <div className="mb-10 rounded-3xl border border-white/80 bg-white/80 p-4 shadow-[0_10px_40px_rgba(15,23,42,0.06)] backdrop-blur-xl">
          <div className="flex flex-col gap-3 lg:flex-row">

            {/* Search */}
            <div className="flex flex-1 items-center gap-3 rounded-2xl bg-gray-50 px-4 py-3.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="h-5 w-5 shrink-0 text-gray-400"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
              </svg>

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by job title, company or skill..."
                className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
              />
            </div>

            {/* Job Type */}
            <select
              className="rounded-2xl border-0 bg-gray-50 px-4 py-3.5 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-pink-200"
            >
              <option>All Job Types</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Remote</option>
            </select>

            {/* Location */}
            <select
              className="rounded-2xl border-0 bg-gray-50 px-4 py-3.5 text-sm text-gray-600 outline-none focus:ring-2 focus:ring-pink-200"
            >
              <option>All Locations</option>
              <option>Karachi, Pakistan</option>
              <option>Lahore, Pakistan</option>
              <option>Islamabad, Pakistan</option>
              <option>Remote</option>
            </select>
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Available Jobs
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredJobs.length}{" "}
              {filteredJobs.length === 1 ? "job" : "jobs"} found
            </p>
          </div>
        </div>

        {/* Job Cards */}
        {filteredJobs.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredJobs.map((job) => (
              <JobCard
  key={job.id}
  job={job}
  savedJobs={savedJobs}
  toggleSaveJob={toggleSaveJob}
/>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white bg-white/80 px-6 py-16 text-center shadow-sm backdrop-blur-xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-50 text-2xl">
              🔍
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              No jobs found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              We couldn't find any jobs matching your search. Try another job
              title, company, or skill.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Jobs;
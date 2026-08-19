import { Link, useParams } from "react-router-dom";
import jobs from "../data/jobs";

function JobDetails({ savedJobs = [], toggleSaveJob }) {
  const { id } = useParams();

  const job = jobs.find((job) => job.id === Number(id));

  if (!job) {
    return (
      <div className="min-h-[70vh] px-5 py-16 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center justify-center rounded-3xl border border-white bg-white/80 px-6 py-16 text-center shadow-xl backdrop-blur-xl">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-50 text-2xl">
            🔍
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Job not found
          </h1>

          <p className="mt-2 text-gray-500">
            The job you're looking for doesn't exist.
          </p>

          <Link
            to="/jobs"
            className="mt-6 rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-pink-600"
          >
            ← Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const isSaved = savedJobs.some(
    (savedJob) => savedJob.id === job.id
  );

  return (
    <div className="min-h-screen px-5 py-10 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl">

        <Link
          to="/jobs"
          className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-pink-600"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            ←
          </span>
          Back to Jobs
        </Link>

        {/* Header */}
        <section className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-8 lg:p-10">

          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-pink-200/40 blur-3xl" />

          <div className="relative">
            <div className="flex flex-col gap-7 md:flex-row md:items-start md:justify-between">

              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-orange-400 text-2xl font-bold text-white shadow-lg">
                  {job.company.charAt(0)}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                      {job.title}
                    </h1>

                    <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-bold text-pink-600">
                      {job.jobType}
                    </span>
                  </div>

                  <p className="mt-2 text-lg font-medium text-gray-500">
                    {job.company}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                    <span>📍 {job.location}</span>
                    <span>💰 {job.salary}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">

                {/* Save */}
                <button
                  onClick={() => toggleSaveJob(job)}
                  className={`rounded-xl border px-6 py-3.5 text-sm font-bold transition-all duration-300 ${
                    isSaved
                      ? "border-pink-200 bg-pink-50 text-pink-600"
                      : "border-gray-200 bg-white text-gray-700 hover:border-pink-200 hover:text-pink-600"
                  }`}
                >
                  {isSaved ? "★ Saved" : "☆ Save Job"}
                </button>

                {/* Apply */}
                <button className="rounded-xl bg-gradient-to-r from-pink-600 to-orange-400 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-200/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl">
                  Apply Now →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">

          <div className="space-y-8">

            <section className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900">
                About the Role
              </h2>

              <p className="mt-4 leading-8 text-gray-600">
                {job.description}
              </p>
            </section>

            <section className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl sm:p-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Requirements
              </h2>

              <ul className="mt-5 space-y-4">
                {job.requirements.map((requirement, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-600"
                  >
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pink-50 text-xs font-bold text-pink-600">
                      ✓
                    </span>

                    <span className="leading-6">
                      {requirement}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-6">

            <section className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
              <h2 className="text-lg font-bold text-gray-900">
                Job Overview
              </h2>

              <div className="mt-5 space-y-5">

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Job Type
                  </p>
                  <p className="mt-1 font-semibold text-gray-700">
                    {job.jobType}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Location
                  </p>
                  <p className="mt-1 font-semibold text-gray-700">
                    {job.location}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Salary
                  </p>
                  <p className="mt-1 font-semibold text-gray-700">
                    {job.salary}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Company
                  </p>
                  <p className="mt-1 font-semibold text-gray-700">
                    {job.company}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-white/80 bg-white/80 p-6 shadow-sm backdrop-blur-xl">
              <h2 className="text-lg font-bold text-gray-900">
                Skills
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default JobDetails;
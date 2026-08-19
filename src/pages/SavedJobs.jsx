import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";

function SavedJobs({ savedJobs, toggleSaveJob }) {
  return (
    <div className="min-h-screen px-5 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-pink-600">
            Your collection
          </p>

          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Saved Jobs
          </h1>

          <p className="mt-3 max-w-2xl text-gray-500">
            Keep track of the opportunities you are interested in and come
            back to them whenever you're ready.
          </p>
        </div>

        {/* Jobs */}
        {savedJobs.length > 0 ? (
          <>
            <div className="mb-6">
              <p className="text-sm text-gray-500">
                You have saved{" "}
                <span className="font-bold text-gray-900">
                  {savedJobs.length}
                </span>{" "}
                {savedJobs.length === 1 ? "job" : "jobs"}.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {savedJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  savedJobs={savedJobs}
                  toggleSaveJob={toggleSaveJob}
                />
              ))}
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="rounded-[2rem] border border-white/80 bg-white/80 px-6 py-20 text-center shadow-[0_15px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-50 to-orange-50 text-3xl">
              ☆
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              No saved jobs yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              When you find an interesting opportunity, click the Save button
              to keep it here.
            </p>

            <Link
              to="/jobs"
              className="mt-7 inline-flex rounded-xl bg-gradient-to-r from-pink-600 to-orange-400 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-pink-200/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              Explore Jobs →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default SavedJobs;
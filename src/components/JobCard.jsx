import { Link } from "react-router-dom";

function JobCard({ job, savedJobs = [], toggleSaveJob }) {
  const isSaved = savedJobs.some(
    (savedJob) => savedJob.id === job.id
  );

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-6 shadow-[0_10px_40px_rgba(15,23,42,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,23,42,0.10)]">

      {/* Decorative Gradient */}
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-pink-100/70 blur-2xl transition-all duration-500 group-hover:bg-orange-100/80" />

      <div className="relative">

        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-orange-400 text-lg font-bold text-white shadow-md shadow-pink-100">
            {job.company.charAt(0)}
          </div>

          <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">
            {job.jobType}
          </span>
        </div>

        <div className="mt-5">
          <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-pink-600">
            {job.title}
          </h3>

          <p className="mt-1 text-sm font-medium text-gray-500">
            {job.company}
          </p>

          <div className="mt-4 flex flex-wrap gap-3 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              📍 {job.location}
            </span>

            <span className="flex items-center gap-1.5">
              💰 {job.salary}
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {job.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors group-hover:bg-pink-50 group-hover:text-pink-600"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">

          <Link
            to={`/jobs/${job.id}`}
            className="flex-1 rounded-xl bg-gray-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition-all duration-300 hover:bg-pink-600"
          >
            View Details
          </Link>

          <button
            onClick={() => toggleSaveJob(job)}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
              isSaved
                ? "border-pink-200 bg-pink-50 text-pink-600"
                : "border-gray-200 text-gray-600 hover:border-pink-200 hover:bg-pink-50 hover:text-pink-600"
            }`}
          >
            {isSaved ? "★ Saved" : "☆ Save"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default JobCard;
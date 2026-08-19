import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import SavedJobs from "./pages/SavedJobs";

function App() {
  const [savedJobs, setSavedJobs] = useState(() => {
    const storedJobs = localStorage.getItem("savedJobs");

    return storedJobs ? JSON.parse(storedJobs) : [];
  });

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  const toggleSaveJob = (job) => {
    setSavedJobs((currentSavedJobs) => {
      const alreadySaved = currentSavedJobs.some(
        (savedJob) => savedJob.id === job.id
      );

      if (alreadySaved) {
        return currentSavedJobs.filter(
          (savedJob) => savedJob.id !== job.id
        );
      }

      return [...currentSavedJobs, job];
    });
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Navbar savedJobs={savedJobs} />

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  savedJobs={savedJobs}
                  toggleSaveJob={toggleSaveJob}
                />
              }
            />

            <Route
              path="/jobs"
              element={
                <Jobs
                  savedJobs={savedJobs}
                  toggleSaveJob={toggleSaveJob}
                />
              }
            />

            <Route
            path="/jobs/:id"
               element={
          <JobDetails savedJobs={savedJobs} toggleSaveJob={toggleSaveJob}
    />
  }
/>

            <Route
              path="/saved"
              element={
                <SavedJobs
                  savedJobs={savedJobs}
                  toggleSaveJob={toggleSaveJob}
                />
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
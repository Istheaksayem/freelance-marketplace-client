import React, { useEffect, useRef, useState, useContext } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { toast } from "react-toastify";

const JobDetails = () => {
  const { user } = useContext(AuthContext);
  const jobModelRef = useRef(null);
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [relatedJobs, setRelatedJobs] = useState([]);

  // Fetch job details
  useEffect(() => {
    fetch(`https://freelance-marketplace-server-zeta.vercel.app/allJobs/${id}`)
      .then(res => res.json())
      .then(data => setJob(data));
  }, [id]);

  // Fetch related jobs
  useEffect(() => {
    if (job?.category) {
      fetch(`https://freelance-marketplace-server-zeta.vercel.app/allJobs`)
        .then(res => res.json())
        .then(data =>
          setRelatedJobs(
            data.filter(item => item.category === job.category && item._id !== job._id)
          )
        );
    }
  }, [job]);

  if (!job) return <p className="text-center mt-10">Loading...</p>;

  // Open modal
  const handleJobModelOpen = () => {
    if (!user) {
      toast.error("Please login first!");
      return;
    }
    jobModelRef.current.showModal();
  };

  // Apply job
  const handleApplyJob = (e) => {
    e.preventDefault();

    const appliedJob = {
      title: job.title,
      category: job.category,
      postedBy: job.postedBy,
      summary: job.summary,
      coverImage: job.coverImage,
      userName: user?.displayName,
      userEmail: user?.email,
      acceptedAt: new Date(),
    };

    fetch("https://freelance-marketplace-server-zeta.vercel.app/accepted-jobs", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(appliedJob),
    })
      .then(res => res.json())
      .then(() => {
        toast.success("Job accepted successfully!");
        jobModelRef.current.close();
      })
      .catch(() => toast.error("Something went wrong!"));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 mb-10 space-y-8">

      {/* ===== Images Section ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[job.coverImage, ...(job.images || [])].map((img, i) => (
          <img
            key={i}
            src={img}
            alt="job"
            className="h-48 w-full object-cover rounded-lg"
          />
        ))}
      </div>

      {/* ===== Overview ===== */}
      <section>
        <h2 className="text-3xl font-bold mb-2">{job.title}</h2>
        <p className="text-gray-600">{job.summary}</p>
      </section>

      {/* ===== Key Information ===== */}
      <section>
        <h3 className="text-xl font-semibold mb-2">Key Information</h3>
        <ul className="list-disc ml-5 text-gray-700">
          <li>Category: {job.category}</li>
          <li>Posted By: {job.postedBy}</li>
          <li>Budget: ${job.budget || "Negotiable"}</li>
          <li>Deadline: {job.deadline || "Flexible"}</li>
        </ul>
      </section>

      {/* ===== Reviews ===== */}
      <section>
        <h3 className="text-xl font-semibold mb-2">Reviews</h3>
        <p className="text-gray-500">⭐ 4.8 / 5 (No reviews yet)</p>
      </section>

      {/* ===== Accept Job Button ===== */}
      <button
        onClick={handleJobModelOpen}
        className="btn btn-secondary w-full"
      >
        Accept Job
      </button>

      {/* ===== Related Jobs ===== */}
      <section>
        <h3 className="text-xl font-semibold mb-3">Related Jobs</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {relatedJobs.slice(0, 4).map(item => (
            <div key={item._id} className="border p-4 rounded-lg">
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-sm text-gray-500">{item.category}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Modal ===== */}
      <dialog ref={jobModelRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-4">Confirm Job Acceptance</h3>

          <form onSubmit={handleApplyJob} className="space-y-3">
            <input
              type="text"
              value={user?.displayName || ""}
              readOnly
              className="input input-bordered w-full"
            />
            <input
              type="email"
              value={user?.email || ""}
              readOnly
              className="input input-bordered w-full"
            />
            <button type="submit" className="btn btn-primary w-full">
              Confirm & Accept
            </button>
          </form>

          <div className="modal-action">
            <form method="dialog">
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>

    </div>
  );
};

export default JobDetails;

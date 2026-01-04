/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from "framer-motion";
import { Link } from 'react-router';
const AllJobsCard = ({ allJob }) => {
  const { _id, coverImage, title, category, postedBy, summary } = allJob;

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -6 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="card bg-base-100 shadow-md rounded-xl h-full flex flex-col"
    >
      {/* Image */}
      <figure className="h-48 overflow-hidden rounded-t-xl">
        <img
          src={coverImage}
          alt={title}
          className="h-full w-full object-cover"
        />
      </figure>

      {/* Body */}
      <div className="card-body flex flex-col justify-between">
        <div>
          <h2 className="card-title text-lg font-semibold">
            {title}
          </h2>

          {/* Meta Info */}
          <div className="text-sm text-gray-500 space-y-1 mt-1">
            <p>📂 Category: {category}</p>
            <p>👤 Posted by: {postedBy}</p>
          </div>

          {/* Description */}
          <p className="text-gray-600 mt-2 line-clamp-3">
            {summary}
          </p>
        </div>

        {/* Button */}
        <Link
          to={`/allJobs/${_id}`}
          className="btn btn-primary w-full mt-4 bg-green-600 hover:bg-green-700"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};



export default AllJobsCard;
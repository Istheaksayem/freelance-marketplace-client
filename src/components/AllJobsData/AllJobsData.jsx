/* eslint-disable no-unused-vars */
import React, { use } from 'react';
import AllJobsCard from '../AllJobsCard/AllJobsCard';
import { motion } from "framer-motion";


const AllJobsData = ({allJobsPromise}) => {
    const allJobs =use(allJobsPromise)
    console.log(allJobs)
    return (
        <div>
              <motion.h1
                initial={{ x:200, opacity: 0, }}    
                animate={{ x:0, opacity: 1,  }}      
                transition={{ duration: 2 }}        
                className="text-4xl font-bold text-blue-600 text-center"
            >
               All jobs here
            </motion.h1>
             <div className='grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4 mt-8'>
                {
                   allJobs.map(allJob =><AllJobsCard
                   key={allJob._id}
                   allJob={allJob}
                   ></AllJobsCard>)
                }
            </div>
        </div>
    );
};

export default AllJobsData;

{/* <div>
      <h1 className="text-4xl font-bold text-center text-blue-600">
        All Jobs Here
      </h1>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4 mt-8">
        {
          !allJobs
            ? Array.from({ length: 8 }).map((_, i) => (
                <JobCardSkeleton key={i} />
              ))
            : allJobs.map(job => (
                <AllJobsCard key={job._id} allJob={job} />
              ))
        }
      </div>
    </div> */}
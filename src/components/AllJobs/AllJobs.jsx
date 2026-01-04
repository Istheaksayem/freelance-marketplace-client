import React, { useState, useEffect } from 'react';
import AllJobsCard from '../AllJobsCard/AllJobsCard';
import JobCardSkeleton from '../JobCardSkeleton/JobCardSkeleton';

const AllJobs = () => {
    const [allJobs, setAllJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [sortBy, setSortBy] = useState('date');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);

    const jobsPerPage = 8;

    useEffect(() => {
        setLoading(true);
        fetch('https://freelance-marketplace-server-zeta.vercel.app/allJobs')
            .then(res => res.json())
            .then(data => {
                setAllJobs(data);
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        let tempJobs = [...allJobs];

        if (search) {
            tempJobs = tempJobs.filter(job =>
                job.title.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (categoryFilter) {
            tempJobs = tempJobs.filter(job => job.category === categoryFilter);
        }

        if (sortBy === 'date') {
            tempJobs.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
        } else if (sortBy === 'title') {
            tempJobs.sort((a, b) => a.title.localeCompare(b.title));
        }

        setFilteredJobs(tempJobs);
    }, [allJobs, search, categoryFilter, sortBy]);

    const displayedJobs = filteredJobs.slice(0, page * jobsPerPage);
    const loadMore = () => setPage(prev => prev + 1);

    return (
        <div className="container mx-auto px-6 py-10">
            <h1 className="text-4xl font-bold text-blue-600 text-center mb-8">
                All Jobs Here
            </h1>

            {/* Search & Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between">
                <input
                    type="text"
                    placeholder="Search jobs..."
                    className="input input-bordered w-full md:w-1/3"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <select
                    className="select select-bordered w-full md:w-1/4"
                    value={categoryFilter}
                    onChange={e => setCategoryFilter(e.target.value)}
                >
                    <option value="">All Categories</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                </select>

                <select
                    className="select select-bordered w-full md:w-1/4"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                >
                    <option value="date">Sort by Date</option>
                    <option value="title">Sort by Title</option>
                </select>
            </div>

            {/* Jobs Grid */}
            {loading ? (
                <div className="grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
                    {Array(jobsPerPage)
                        .fill(0)
                        .map((_, index) => (
                            <JobCardSkeleton key={index} />
                        ))}
                </div>
            ) : (
                <div className="grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4">
                    {displayedJobs.map(job => (
                        <AllJobsCard key={job._id} allJob={job} />
                    ))}
                </div>
            )}

            {/* Load More button */}
            {displayedJobs.length < filteredJobs.length && !loading && (
                <div className="flex justify-center mt-6">
                    <button
                        className="btn btn-primary bg-green-600 hover:bg-green-700"
                        onClick={loadMore}
                    >
                        Load More
                    </button>
                </div>
            )}
        </div>
    );
};

export default AllJobs;

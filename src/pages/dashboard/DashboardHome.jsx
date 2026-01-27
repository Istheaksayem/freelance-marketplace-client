import React, { use, useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AuthContext } from '../../Context/AuthContext';

const DashboardHome = () => {
    const [stats, setStats] = useState({ totalJobs: 0, totalTasks: 0, pendingTasks: 0 });
    const [chartData, setChartData] = useState([]);
    const [recentJobs, setRecentJobs] = useState([]);
    
   
    const { user } = use(AuthContext);
    const userEmail = user?.email;

    useEffect(() => {
        if (userEmail) {
            // 1. Fetch Stats (Cards er jonno)
            axios.get(`https://freelance-marketplace-server-zeta.vercel.app/dashboard-stats?email=${userEmail}`)
                .then(res => {
                    setStats(res.data);
                })
                .catch(err => console.error("Stats fetch error:", err));

            // 2. Fetch Chart Data
            axios.get(`https://freelance-marketplace-server-zeta.vercel.app/chart-data?email=${userEmail}`)
                .then(res => setChartData(res.data));

            // 3. Fetch Recent Jobs (Table er jonno)
            axios.get(`https://freelance-marketplace-server-zeta.vercel.app/myAddedJobs?email=${userEmail}`)
                .then(res => setRecentJobs(res.data.slice(0, 5))); 
        }
    }, [userEmail]); // userEmail change holei call hobe

    return (
        <div className="p-4 space-y-6">
            <h2 className="text-2xl font-bold">Welcome, {user?.displayName || 'User'}!</h2>

            {/* 1. Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="stat bg-blue-600 text-white rounded-box shadow-lg">
                    <div className="stat-title text-blue-100">Total Added Jobs</div>
                    {/* Ekhane stats.totalJobs hobe, stats.length noy */}
                    <div className="stat-value">{stats.totalJobs}</div>
                </div>
                
                <div className="stat bg-emerald-600 text-white rounded-box shadow-lg">
                    <div className="stat-title text-emerald-100">Accepted Tasks</div>
                    <div className="stat-value">{stats.totalTasks}</div>
                </div>
                
                <div className="stat bg-orange-600 text-white rounded-box shadow-lg">
                    <div className="stat-title text-orange-100">Pending Tasks</div>
                    <div className="stat-value">{stats.pendingTasks}</div>
                </div>
            </div>

            {/* 2. Chart Section */}
            <div className="bg-base-200 p-6 rounded-xl shadow-inner h-[350px]">
                <h3 className="text-lg font-bold mb-4">Activity Overview (Jobs vs Tasks)</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="jobs" fill="#2563eb" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="tasks" fill="#10b981" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* 3. Recent Activity Table */}
            <div className="bg-base-100 border border-base-300 rounded-box shadow-sm">
                <div className="p-4 border-b border-base-300">
                    <h3 className="font-bold">Recent Job Postings</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>Job Title</th>
                                <th>Category</th>
                                <th>Date Posted</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentJobs.length > 0 ? (
                                recentJobs.map(job => (
                                    <tr key={job._id}>
                                        <td className="font-medium">{job.title}</td>
                                        <td><span className="badge badge-outline">{job.category}</span></td>
                                        <td>{new Date(job.postedDate).toLocaleDateString()}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="text-center py-4 text-gray-400">No jobs found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
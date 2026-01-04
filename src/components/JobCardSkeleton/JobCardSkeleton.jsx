const JobCardSkeleton = () => {
  return (
    <div className="card bg-base-100 shadow rounded-xl animate-pulse">
      <div className="h-48 bg-gray-300 rounded-t-xl"></div>
      <div className="card-body space-y-3">
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        <div className="h-3 bg-gray-300 rounded w-full"></div>
        <div className="h-10 bg-gray-300 rounded mt-4"></div>
      </div>
    </div>
  );
};

export default JobCardSkeleton;

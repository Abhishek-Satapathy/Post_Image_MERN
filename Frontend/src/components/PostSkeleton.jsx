const PostSkeleton = () => {
  return (
    <div className="w-75 rounded-xl overflow-hidden shadow-md bg-white animate-pulse">
      
      {/* Image skeleton */}
      <div className="w-full h-72 bg-gray-300"></div>

      {/* Text skeleton */}
      <div className="p-3 space-y-2">
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
      </div>
    </div>
  );
};

export default PostSkeleton;
import React, { useEffect, useState } from "react";
import { getPost } from "../services/endPoints";
import PostCard from "./PostCard";
import CreatePostModal from "./CreatePostModal";
import PostSkeleton from "./PostSkeleton";

const PostGrid = () => {
  const [posts, setPosts] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true); // 👈 NEW

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const result = await getPost();
      setPosts(result.posts);
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <div className="p-6">

      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Posts</h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Create Post
        </button>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {loading
          ? Array(8) // 👈 show 8 skeletons
              .fill(0)
              .map((_, i) => <PostSkeleton key={i} />)
          : posts.map((item) => (
              <PostCard key={item._id} item={item} />
            ))}
      </div>

      {/* Modal */}
      {open && <CreatePostModal setOpen={setOpen} />}
    </div>
  );
};

export default PostGrid;
import React, { useState } from "react";

const PostCard = ({ item }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="w-75 rounded-xl overflow-hidden shadow-md bg-white hover:shadow-xl transition duration-300">
        
        <div className="relative cursor-pointer" onClick={() => setOpen(true)}>
          <img
            src={item.image}
            alt="post"
            className="w-full h-72 object-cover"
          />

          {/* overlay caption */}
          <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition flex items-end p-3">
            <p className="text-white text-sm">{item.caption}</p>
          </div>
        </div>

        <div className="p-3">
          <p className="text-gray-700 text-sm font-medium line-clamp-2">
            {item.caption}
          </p>
        </div>
      </div>

      {/* Full Image Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          
          {/* Close Button */}
          <button
            className="absolute top-5 right-5 text-white text-3xl font-bold hover:text-gray-300"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <img
            src={item.image}
            alt="full"
            className="max-h-[90%] max-w-[90%] rounded-lg"
          />
        </div>
      )}
    </>
  );
};

export default PostCard;
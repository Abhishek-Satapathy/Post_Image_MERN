import React, { useState } from "react";
import { createPost } from "../services/endPoints";

const CreatePostModal = ({ setOpen }) => {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData();
    formData.append("caption", caption);
    formData.append("image", image);

    const res = await createPost(formData);

    setLoading(false);

    if (res?.message) {
      setMessage(res.message);
    }

    setTimeout(() => {
      setOpen(false);
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={() => setOpen(false)}
    >
      <div
        className="bg-white p-6 rounded-2xl w-[420px] shadow-xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-3 right-4 text-2xl text-gray-500 hover:text-black"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-5 text-center">
          Create Post
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Upload */}
          <label className="cursor-pointer border-2 border-dashed border-gray-300 rounded-lg h-48 flex items-center justify-center hover:border-blue-500 transition">

            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="h-full w-full object-cover rounded-lg"
              />
            ) : (
              <span className="text-gray-500 text-sm">
                Click to upload image
              </span>
            )}

            <input
              type="file"
              className="hidden"
              onChange={handleImage}
              required
            />
          </label>

          {/* Caption */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Caption
            </label>

            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
              rows={3}
            />
          </div>

          {/* Message */}
          {message && (
            <p className="text-green-600 text-sm text-center">{message}</p>
          )}

          {/* Button */}
          <button
            disabled={loading}
            className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition flex justify-center items-center"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="white"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="white"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                Uploading...
              </span>
            ) : (
              "Create Post"
            )}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
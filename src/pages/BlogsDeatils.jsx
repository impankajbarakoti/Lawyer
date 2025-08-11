import React from "react";
import Blogs from "./Blogs";
export default function BlogDetails({ blog, onBack }) {
  if (!blog) return null;

  return (
    <div className="max-w-5xl mx-auto py-10 px-6">
      <button onClick={onBack} className="mb-6 text-blue-600 hover:underline">
        ← Back to Blogs
      </button>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <img
          src={blog.img}
          alt={blog.title}
          className="w-full h-72 object-contain"
        />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
          <p className="text-gray-700 leading-relaxed">{blog.fullDesc}</p>
        </div>
      </div>
    </div>
  );
}

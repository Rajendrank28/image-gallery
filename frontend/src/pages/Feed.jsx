import React, { useEffect, useState } from "react";
import axios from "axios";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-xl mx-auto px-4">
        <h1 className="text-2xl font-bold mb-6 text-center">All Posts</h1>

        {posts.length === 0 ? (
          <p className="text-center text-gray-500">No posts available</p>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <img
                  src={post.image}
                  alt="post"
                  className="w-full h-72 object-cover"
                />

                <div className="p-4">
                  <p className="text-gray-700">{post.caption}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;

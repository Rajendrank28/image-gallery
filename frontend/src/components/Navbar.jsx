import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-indigo-600 text-white p-4 flex gap-6">
      <Link to="/">Feed</Link>
      <Link to="/create-post">Create Post</Link>
      <Link to="/about">About</Link>
    </nav>
  );
};

export default Navbar;

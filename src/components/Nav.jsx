import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className=" fixed top-0 left-0 w-full py-0  p-4 border-b border-black z-50 bg-gray-800 text-white">
      <div className=" max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h2 className="text-xl font-bold">FreeEduca</h2>
        <ul className="flex space-x-6">
          <li>
            <Link to="/" className="hover:text-yellow-400">Home</Link>
          </li>
          <li>
            <Link to="/login" className="hover:text-yellow-400">Login</Link>
          </li>
          <li>
            <Link to="/lecture" className="hover:text-yellow-400">Lecture </Link>
          </li>
          <li>
            <Link to="/notes" className="hover:text-yellow-400"> Notes</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Nav;

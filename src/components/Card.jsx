import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Card = ({ title, image, description }) => {

    const navigate=useNavigate();
  return (
    <>
    <div className="max-w-sm bg-white  hover:scale-105 transition-all rounded-lg shadow-md overflow-hidden">
      <img className="w-100 h-48 object-cover" src={image} alt={title} />
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-2">{title}</h2>
        <p className="text-gray-600 text-sm">{description}</p>
        <button onClick={()=>{navigate(`/${title}`); scrollTo(0,0)}}  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Good to Go
        </button>
      </div>
    </div>
    </>
  );
};

export default Card;

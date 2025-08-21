'use client';

import { useState } from 'react';

const InteractiveUI = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="relative z-10 p-8 bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg rounded-xl shadow-lg border border-opacity-20 border-white max-w-md mx-auto text-center text-white">
      <h2 className="text-2xl font-bold mb-4">Interactive UI</h2>
      <p className="text-lg mb-4">Count: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Increment
      </button>
      <button
        onClick={() => setCount(count - 1)}
        className="ml-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
      >
        Decrement
      </button>
    </div>
  );
};

export default InteractiveUI;
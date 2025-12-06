import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <>
      <div className="flex justify-center mt-6">
        <input
          className="border px-4 py-2 w-[400px] rounded-l-lg"
          placeholder="Enter search title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-5 rounded-r-lg">
          Search
        </button>
      </div>
    </>
  );
}

export default SearchBar;

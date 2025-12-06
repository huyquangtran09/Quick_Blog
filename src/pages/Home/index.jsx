import React from "react";
import { useState } from "react";

import Header from "../../components/Header";
import SearchBar from "../../components/SearchBar";
import Footer from "../../components/Footer";

function Home() {
  const [search, setSearch] = useState("");
  return (
    <div>
      <Header />

      <div className="text-center mt-20">
        <h1 className="text-5xl font-bold">
          Your own <span className="text-blue-600">blogging</span> platform.
        </h1>

        <p className="mt-4 text-gray-500 w-[700px] mx-auto">
          This is your space to think out loud, to share what matters, and to
          write without filters. Whether it's one word or a thousand, your story
          starts right here.
        </p>
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="mt-20 text-center opacity-60">
        <img src="" className="w-40 mx-auto" />
        <h2 className="text-xl font-semibold mt-4">
          We could not find any blog
        </h2>
        <p>Please try again with a different search query.</p>
      </div>

      <Footer />
    </div>
  );
}

export default Home;

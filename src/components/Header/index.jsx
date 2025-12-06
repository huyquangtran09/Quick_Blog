import React from "react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo from "../../assets/logo.png";

function Header() {
  // Lấy theme từ localStorage
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );
  // Theo dõi theme để thêm/gỡ class dark
  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);
  return (
    <>
      <header className="flex justify-between px-10 py-5 items-center">
        <Link to="/">
          <img src={Logo} className="w-16" />
        </Link>

        <nav className="flex items-center gap-4">
          <Link
            to="/create-blog"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            + Create Blog
          </Link>

          <button
            className="border px-3 py-2 rounded-lg"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="tabler-icon tabler-icon-moon"
            >
              <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"></path>
            </svg>
          </button>

          <Link to="/login" className="border px-3 py-2 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-user"
            >
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </Link>
        </nav>
      </header>
    </>
  );
}

export default Header;

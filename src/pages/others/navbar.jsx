
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";
import { RiVipDiamondFill } from "react-icons/ri";
import { FaGraduationCap, FaSun, FaMoon } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";

function Navbar() {
  const [login, setLogin] = useState(false);
  const [role, setRole] = useState(null);
  const [dark, setDark] = useState(
    document.documentElement.classList.contains("dark")
  );
  const [more, setMore] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Check Login
  useEffect(() => {
    const token = localStorage.getItem("token");

    try {
      const data = token ? jwtDecode(token) : null;
      setLogin(!!data);
      setRole(data?.role || null);
    } catch {
      setLogin(false);
      setRole(null);
    }
  }, []);

  // Change Theme
  const changeTheme = () => {
    const newTheme = !dark;
    document.documentElement.classList.toggle("dark", newTheme);
    setDark(newTheme);
  };

  // Logout
  const logout = async () => {
    await signOut(getAuth());
    localStorage.removeItem("token");

    setLogin(false);
    setRole(null);
    setMore(false);

    navigate("/result", {
      state: {
        message: "Logout success",
        value: true,
        next: "/"
      }
    });
  };

  // Navigation Items
  const items = [
    {
      name: "Home",
      path: "/",
      icon: <i className="fa-solid fa-house" />
    },
    {
      name: "Rock",
      path: "/rock",
      icon: <RiVipDiamondFill />
    },
    {
      name: "Learn",
      path: "/learn",
      icon: <FaGraduationCap />
    }
  ];

  return (
    <>
      {/* Top Header */}
      <header
        className="fixed top-0 left-0 w-full h-14 z-40
        flex items-center justify-between px-5
        bg-white/90 dark:bg-zinc-950/90
        backdrop-blur-xl
        border-b border-gray-200/60 dark:border-zinc-800"
      >
        {/* Logo */}
        <img
          src="/m.png"
          alt="Market Rock"
          className="w-9 h-9 object-contain"
        />

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* Sign In / Profile */}
          <Link
            to={login ? "/profile" : "/singIn"}
            className="flex items-center justify-center
            gap-2 px-3 h-9 rounded-full
            bg-emerald-500/10 text-emerald-600
            dark:text-emerald-400
            hover:bg-emerald-500/20 transition"
          >
            <i className={`fa-solid ${
              login ? "fa-user" : "fa-right-to-bracket"
            }`} />

            <span className="text-xs font-semibold">
              {login ? "Profile" : "Sign In"}
            </span>
          </Link>
        </div>
      </header>

      {/* Bottom Navbar */}
      <nav
        className="fixed bottom-3 left-1/2 -translate-x-1/2
        w-[calc(100%-20px)] max-w-[520px] z-50"
      >
        <div
          className="relative h-15 flex items-center justify-around
          px-1 py-2 rounded-2xl
          bg-white/95 dark:bg-zinc-900/95
          backdrop-blur-xl
          border border-gray-200 dark:border-zinc-700
          shadow-[0_8px_35px_rgba(0,0,0,0.16)]"
        >

          {/* Main Navigation */}
          {items.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMore(false)}
                className={`flex flex-col items-center justify-center
                gap-1 flex-1 py-2 rounded-xl
                transition-all duration-200
                ${
                  active
                    ? "text-emerald-500"
                    : "text-gray-500 dark:text-gray-400 hover:text-emerald-500"
                }`}
              >
                <span className={`text-xl transition-transform
                  ${active ? "scale-110" : ""}`}>
                  {item.icon}
                </span>

                <span className="text-[10px] font-medium">
                  {item.name}
                </span>
              </Link>
            );
          })}

          {/* More */}
          <div className="relative flex-1 flex justify-center">

            <button
              onClick={() => setMore(!more)}
              className={`flex flex-col items-center justify-center
              gap-1 py-2 w-full transition
              ${
                more
                  ? "text-emerald-500"
                  : "text-gray-500 dark:text-gray-400"
              }`}
            >
              <i className="fa-solid fa-ellipsis text-xl" />
              <span className="text-[10px] font-medium">
                More
              </span>
            </button>

            {/* More Dropdown */}
            {more && (
              <div
                className="absolute bottom-[70px] right-0 w-48
                p-2 rounded-2xl shadow-xl
                bg-white dark:bg-zinc-900
                border border-gray-200 dark:border-zinc-700
                text-gray-700 dark:text-gray-200"
              >
                <button
               onClick={() => {
              changeTheme();
                 setMore(false);
                }}
              className="w-full text-left px-4 py-3 rounded-xl text-sm
            hover:bg-emerald-50 dark:hover:bg-zinc-800
            hover:text-emerald-500 transition"
            >
           <i className={`fa-solid ${dark ? "fa-sun" : "fa-moon"} mr-2`} />
            {dark ? "Light Mode" : "Dark Mode"}
             </button>
                {[
                  ["About", "/about"],
                  ["Contact", "/contact"],
                  ["Help", "/help"],
                  ...(role === "ADMIN"
                    ? [["Admin", "/admin"]]
                    : [])
                ].map(([name, path]) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setMore(false)}
                    className="block px-4 py-3 rounded-xl text-sm
                    hover:bg-emerald-50 dark:hover:bg-zinc-800
                    hover:text-emerald-500 transition"
                  >
                    {name}
                  </Link>
                ))}

                {login && (
                  <>
                    <div className="h-px bg-gray-200 dark:bg-zinc-700 my-1" />

                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-3
                      text-sm text-red-500
                      hover:bg-red-50 dark:hover:bg-zinc-800
                      rounded-xl transition"
                    >
                      <i className="fa-solid fa-right-from-bracket mr-2" />
                      Logout
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;

import { Link } from "react-router-dom";

const Navbar = () => {
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("name");

  const handleLogout = (): void => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("name");
    localStorage.removeItem("role");

    alert("Logged Out Successfully");

    window.location.href = "/";
  };

  return (
    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-white/80
        backdrop-blur-xl
        border-b
        border-slate-200
        shadow-sm
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          flex
          items-center
          justify-between
          px-6
          lg:px-10
          py-4
        "
      >
        {/* Logo */}

        <Link to="/">
          <h1
            className="
              text-3xl
              font-extrabold
              bg-gradient-to-r
              from-blue-600
              to-cyan-500
              bg-clip-text
              text-transparent
              cursor-pointer
              hover:scale-105
              transition-all
            "
          >
            DiaSense AI
          </h1>
        </Link>

        {/* Desktop Menu */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-8
            text-slate-700
            font-medium
          "
        >
          <a
            href="#home"
            className="hover:text-blue-600 transition-all"
          >
            Home
          </a>

          <a
            href="#assessment"
            className="hover:text-blue-600 transition-all"
          >
            Assessment
          </a>

          <a
            href="#retina"
            className="hover:text-blue-600 transition-all"
          >
            Retina Scan
          </a>

          <a
            href="#history"
            className="hover:text-blue-600 transition-all"
          >
            History
          </a>

          <a
            href="#dashboard"
            className="hover:text-blue-600 transition-all"
          >
            Dashboard
          </a>
        </div>

        {/* User Area */}

        {token ? (
          <div className="flex items-center gap-4">
            <div
              className="
                hidden
                md:flex
                items-center
                gap-2
                bg-slate-100
                px-4
                py-2
                rounded-full
              "
            >
              <span>👋</span>

              <span className="font-semibold text-slate-700">
                {name}
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="
                bg-red-500
                hover:bg-red-600
                text-white
                px-5
                py-2.5
                rounded-full
                font-semibold
                transition-all
                hover:scale-105
              "
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login">
              <button
                className="
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  px-6
                  py-2.5
                  rounded-full
                  font-semibold
                  transition-all
                  hover:scale-105
                "
              >
                Login
              </button>
            </Link>

            <Link to="/register">
              <button
                className="
                  bg-gradient-to-r
                  from-green-500
                  to-emerald-500
                  hover:from-green-600
                  hover:to-emerald-600
                  text-white
                  px-6
                  py-2.5
                  rounded-full
                  font-semibold
                  transition-all
                  hover:scale-105
                "
              >
                Register
              </button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
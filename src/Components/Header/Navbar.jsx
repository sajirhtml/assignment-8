import { NavLink } from "react-router-dom";

const Navbar = () => {
  const links = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "m-2 font-bold underline underline-offset-8 decoration-2" : "m-2"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/myBookings"
        className={({ isActive }) =>
          isActive ? "m-2 font-bold underline underline-offset-8 decoration-2" : "m-2"
        }
      >
        My-Bookings
      </NavLink>

      <NavLink
        to="/blogs"
        className={({ isActive }) =>
          isActive ? "m-2 font-bold underline underline-offset-8 decoration-2" : "m-2"
        }
      >
        Blogs
      </NavLink>

      <NavLink
        to="/error"
        className={({ isActive }) =>
          isActive ? "m-2 font-bold underline underline-offset-8 decoration-2" : "m-2"
        }
      >
        Contact Us
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <img src="logo.png" alt="Logo" />
        <a className="btn btn-ghost text-2xl">Law.BD</a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end">
        <button
          type="button"
          className="text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-4 
          focus:ring-green-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 
          dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800"
        >
          Contact Now
        </button>
      </div>
    </div>
  );
};

export default Navbar;
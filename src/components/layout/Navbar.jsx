import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-3xl font-extrabold text-blue-600"
        >
          GradLink
        </Link>

        <div className="flex gap-6 items-center">

          <Link
            to="/jobs"
            className="text-slate-700 hover:text-blue-600"
          >
            Jobs
          </Link>

          <Link
            to="/login"
            className="text-slate-700 hover:text-blue-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-blue-600 text-white px-5 py-2 rounded-xl"
          >
            Get Started
          </Link>

        </div>

      </div>
    </nav>
  );
}
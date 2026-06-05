import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-6">

      <h2 className="text-3xl font-bold mb-10">
        GradLink
      </h2>

      <nav className="space-y-4">

        <Link
          to="/dashboard"
          className="block hover:text-blue-400"
        >
          Dashboard
        </Link>

        <Link
          to="/profile"
          className="block hover:text-blue-400"
        >
          Profile
        </Link>

        <Link
          to="/applications"
          className="block hover:text-blue-400"
        >
          Applications
        </Link>

        <Link
  to="/applications"
  className="block hover:text-blue-400"
>
  Applications
</Link>

        <Link
          to="/jobs"
          className="block hover:text-blue-400"
        >
          Jobs
        </Link><Link
  to="/post-job"
  className="block hover:text-blue-400"
>
  Post Job
</Link>



      </nav>

    </div>
  );
}
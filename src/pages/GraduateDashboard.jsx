import Sidebar from "../components/dashboard/Sidebar";
import DashboardCard from "../components/dashboard/DashboardCard";

export default function GraduateDashboard() {
  const user = JSON.parse(
    localStorage.getItem("gradlinkUser")
  );

  return (
    <div className="flex bg-slate-100 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-10">

        <h1 className="text-5xl font-bold">
          Welcome, {user?.name}
        </h1>

        <p className="text-slate-600 mt-2">
          Here's an overview of your activity.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <DashboardCard
            title="Applications"
            value="12"
          />

          <DashboardCard
            title="Saved Jobs"
            value="8"
          />

          <DashboardCard
            title="Profile Score"
            value="85%"
          />

        </div>

      </div>

    </div>
  );
}
import {
  BriefcaseIcon,
  BuildingOffice2Icon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

import JobSearch from "../components/jobs/JobSearch";
import FeaturedCompanies from "../components/jobs/FeaturedCompanies";

export default function Home() {
  const jobs = [
    {
      title: "Junior Software Developer",
      company: "TechNova",
      location: "Harare",
    },
    {
      title: "Graduate Data Analyst",
      company: "FinBank",
      location: "Bulawayo",
    },
    {
      title: "Frontend Developer",
      company: "Innovate Africa",
      location: "Remote",
    },
  ];

  return (
    <div className="bg-slate-50">

      {/* HERO */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
              Graduate Career Platform
            </span>

            <h1 className="mt-6 text-6xl font-bold text-slate-900">
              Launch Your Career{" "}
              <span className="text-blue-600">With Confidence</span>
            </h1>

            <p className="mt-6 text-xl text-slate-600">
              Connect with employers, discover opportunities,
              and build the future you deserve.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-xl hover:bg-blue-700 transition">
                Find Jobs
              </button>

              <button className="border border-slate-300 px-8 py-4 rounded-xl">
                Hire Graduates
              </button>
            </div>

            <div className="mt-10">
              <JobSearch />
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Students"
              className="rounded-2xl"
            />
          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-2xl p-8 shadow text-center">
            <UserGroupIcon className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 text-4xl font-bold">10K+</h3>
            <p className="text-slate-500">Graduates</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow text-center">
            <BuildingOffice2Icon className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 text-4xl font-bold">500+</h3>
            <p className="text-slate-500">Companies</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow text-center">
            <BriefcaseIcon className="w-10 h-10 text-blue-600 mx-auto" />
            <h3 className="mt-4 text-4xl font-bold">2,500+</h3>
            <p className="text-slate-500">Jobs Posted</p>
          </div>

        </div>
      </section>

      {/* FEATURED COMPANIES */}
      <FeaturedCompanies />

      {/* JOBS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold mb-10">
            Latest Opportunities
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {jobs.map((job, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition"
              >
                <h3 className="text-xl font-bold">{job.title}</h3>
                <p className="text-slate-500 mt-2">{job.company}</p>
                <p className="text-slate-500">{job.location}</p>

                <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg">
                  Apply Now
                </button>
              </div>
            ))}

          </div>
        </div>
      </section>


      <section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center mb-12">
      Success Stories
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-slate-50 p-6 rounded-2xl shadow">
        <p>
          "GradLink helped me secure my first software engineering job."
        </p>

        <h4 className="mt-4 font-bold">
          Tendai M.
        </h4>
      </div>

      <div className="bg-slate-50 p-6 rounded-2xl shadow">
        <p>
          "We hired 5 graduates through GradLink in one month."
        </p>

        <h4 className="mt-4 font-bold">
          TechNova HR
        </h4>
      </div>

      <div className="bg-slate-50 p-6 rounded-2xl shadow">
        <p>
          "The best graduate recruitment platform I've used."
        </p>

        <h4 className="mt-4 font-bold">
          Innovate Africa
        </h4>
      </div>

    </div>

  </div>
</section>

    </div>
  );
}
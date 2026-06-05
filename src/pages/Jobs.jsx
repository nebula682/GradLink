export default function Jobs() {
  const jobs = [
    {
      title: "Frontend Developer",
      company: "TechNova",
      location: "Harare",
    },
    {
      title: "Graduate Accountant",
      company: "FinBank",
      location: "Bulawayo",
    },
    {
      title: "Software Engineer",
      company: "Innovate Africa",
      location: "Remote",
    },
  ];

  const handleApply = (job) => {
    let existing = [];

    try {
      existing = JSON.parse(localStorage.getItem("applications")) || [];
    } catch (err) {
      existing = [];
    }

    const alreadyApplied = existing.some(
      (app) =>
        app.title === job.title &&
        app.company === job.company
    );

    if (alreadyApplied) {
      alert("You already applied for this job!");
      return;
    }

    const newApplication = {
      id: Date.now(),
      title: job.title,
      company: job.company,
      location: job.location,
    };

    existing.push(newApplication);

    localStorage.setItem(
      "applications",
      JSON.stringify(existing)
    );

    alert("Application submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <h1 className="text-5xl font-bold mb-10">
          Available Jobs
        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {jobs.map((job, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow hover:shadow-xl transition"
            >
              <h3 className="text-2xl font-bold">
                {job.title}
              </h3>

              <p className="mt-2 text-slate-600">
                {job.company}
              </p>

              <p className="text-slate-500">
                {job.location}
              </p>

              <button
                onClick={() => handleApply(job)}
                className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Apply
              </button>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}
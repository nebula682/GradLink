export default function Applications() {
  let applications = [];

  try {
    applications = JSON.parse(
      localStorage.getItem("applications") || "[]"
    );
  } catch (err) {
    applications = [];
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-5xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10">
          My Applications
        </h1>

        {applications.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow">
            No applications found.
          </div>
        ) : (
          applications.map((job) => (
            <div
              key={job.id}
              className="bg-white p-6 rounded-xl shadow mb-4"
            >
              <h2 className="text-xl font-bold">
                {job.title}
              </h2>

              <p>{job.company}</p>
              <p>{job.location}</p>
            </div>
          ))
        )}

      </div>
    </div>
  );
}
import { useState } from "react";

export default function PostJob() {
  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(job);

    alert("Job posted successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-100 py-16">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow">

        <h1 className="text-4xl font-bold mb-8">
          Post A New Job
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            name="title"
            placeholder="Job Title"
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
          />

          <input
            name="company"
            placeholder="Company Name"
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
          />

          <input
            name="location"
            placeholder="Location"
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
          />

          <textarea
            name="description"
            placeholder="Job Description"
            rows="6"
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
          />

          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            Post Job
          </button>

        </form>

      </div>

    </div>
  );
}
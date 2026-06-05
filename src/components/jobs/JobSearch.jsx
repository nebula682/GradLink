export default function JobSearch() {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">

      <div className="grid md:grid-cols-3 gap-4">

        <input
          type="text"
          placeholder="Job title..."
          className="border p-3 rounded-xl"
        />

        <input
          type="text"
          placeholder="Location..."
          className="border p-3 rounded-xl"
        />

        <button
          className="
            bg-blue-600
            text-white
            rounded-xl
            font-semibold
          "
        >
          Search Jobs
        </button>

      </div>

    </div>
  );
}
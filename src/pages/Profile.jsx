export default function Profile() {
  const user = JSON.parse(
    localStorage.getItem("gradlinkUser")
  );

  return (
    <div className="max-w-4xl mx-auto py-16">
      <div className="bg-white rounded-2xl shadow p-8">

        <h1 className="text-4xl font-bold">
          Profile
        </h1>

        <div className="mt-8 space-y-4">

          <p>
            <strong>Name:</strong> {user?.name}
          </p>

          <p>
            <strong>Email:</strong> {user?.email}
          </p>

          <p>
            <strong>Role:</strong> {user?.role}
          </p>

        </div>

      </div>
    </div>
  );
}
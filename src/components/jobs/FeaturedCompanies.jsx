export default function FeaturedCompanies() {
  const companies = [
    "Google",
    "Microsoft",
    "Deloitte",
    "PwC",
    "Econet",
    "Old Mutual"
  ];

  return (
    <section className="py-20">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Featured Employers
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {companies.map(company => (
            <div
              key={company}
              className="
                bg-white
                p-8
                rounded-2xl
                shadow
                text-center
              "
            >
              <h3 className="text-2xl font-bold">
                {company}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}